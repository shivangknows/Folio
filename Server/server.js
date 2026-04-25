require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const connectDB = require("./config/db");

// ── Routes ──────────────────────────────────────────────────────────────────
const authRoutes = require("./routes/auth");
const documentRoutes = require("./routes/documents");

// ── Connect DB ───────────────────────────────────────────────────────────────
connectDB();

// ── App setup ────────────────────────────────────────────────────────────────
const app = express();
const httpServer = http.createServer(app); // wrap express in http for Socket.IO

// ── Socket.IO setup ──────────────────────────────────────────────────────────
const io = new Server(httpServer, {
  cors: {
     origin: (origin, callback) => {
      if (
        !origin ||
        origin.startsWith("http://localhost:") ||
        origin.startsWith("http://127.0.0.1:")
      ) {
        callback(null, true);
      } else {
        callback("CORS not allowed");
      }
    },
    methods: ["GET", "POST"],
    credentials: true
  },
});

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({  origin: function (origin, callback) {
    if (!origin) return callback(null, true);

    if (
      origin.startsWith("http://localhost:") ||
      origin.startsWith("http://127.0.0.1:")
    ) {
      return callback(null, true);
    }

    return callback(new Error("Not allowed by CORS"));
  }, credentials: true 
}));
app.use(express.json());

// ── REST API Routes ───────────────────────────────────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api/documents", documentRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ── Socket.IO — Real-time editing + Chat (Phase 2 & 3) ───────────────────────
//
// Each document gets its own "room" = the document's _id or token
// Users joining via readToken  → read-only room (they can only chat, not edit)
// Users joining via writeToken → edit room (can edit + chat)
// Owner → full control
//
// Events:
//   client → server:  join-document, leave-document, send-edit, send-chat-message
//   server → client:  document-users, receive-edit, receive-chat-message, user-joined, user-left

// In-memory map of active rooms: { roomId: [{ socketId, name, color, access }] }
const activeRooms = {};

io.on("connection", (socket) => {
  console.log(`🔌 Socket connected: ${socket.id}`);

  // ── Join a document room ───────────────────────────────────────────────────
  socket.on("join-document", ({ documentId, user, access }) => {
    // access = "owner" | "write" | "read"
    socket.join(documentId);
    socket.data.documentId = documentId;
    socket.data.user = user;
    socket.data.access = access;

    // Track user in room
    if (!activeRooms[documentId]) activeRooms[documentId] = [];
    // Remove stale entry for this socket if reconnecting
    activeRooms[documentId] = activeRooms[documentId].filter(
      (u) => u.socketId !== socket.id
    );
    activeRooms[documentId].push({
      socketId: socket.id,
      name: user.name,
      color: user.color || "#378ADD",
      access,
    });

    // Tell everyone in the room who is currently active
    io.to(documentId).emit("document-users", activeRooms[documentId]);

    // Announce arrival to others
    socket.to(documentId).emit("user-joined", {
      name: user.name,
      color: user.color,
    });

    console.log(`📄 ${user.name} joined doc ${documentId} as [${access}]`);
  });

  // ── Receive edit and broadcast to others in room ───────────────────────────
  // Only "owner" and "write" users should emit this — frontend enforces it,
  // but you can add server-side check here too for security.
  socket.on("send-edit", ({ documentId, delta }) => {
    const access = socket.data.access;
    if (access === "read") return; // silently ignore read-only users trying to edit

    // Broadcast the delta to everyone else in the room (not the sender)
    socket.to(documentId).emit("receive-edit", { delta });
  });

  // ── Chat message ────────────────────────────────────────────────────────────
  // Anyone in the room (read, write, owner) can chat
  socket.on("send-chat-message", ({ documentId, message }) => {
    const user = socket.data.user;
    if (!user) return;

    const chatMessage = {
      sender: {
        name: user.name,
        color: user.color || "#378ADD",
      },
      text: message,
      sentAt: new Date().toISOString(),
    };

    // Broadcast to everyone in the room including sender
    io.to(documentId).emit("receive-chat-message", chatMessage);
  });

  // ── Cursor position broadcast (nice-to-have, Phase 2) ─────────────────────
  socket.on("cursor-move", ({ documentId, position }) => {
    socket.to(documentId).emit("cursor-update", {
      socketId: socket.id,
      user: socket.data.user,
      position,
    });
  });

  // ── Disconnect ─────────────────────────────────────────────────────────────
  socket.on("disconnect", () => {
    const { documentId, user } = socket.data;

    if (documentId && activeRooms[documentId]) {
      activeRooms[documentId] = activeRooms[documentId].filter(
        (u) => u.socketId !== socket.id
      );

      // Clean up empty rooms
      if (activeRooms[documentId].length === 0) {
        delete activeRooms[documentId];
      } else {
        // Update the remaining users with the new list
        io.to(documentId).emit("document-users", activeRooms[documentId]);
        if (user) {
          io.to(documentId).emit("user-left", { name: user.name });
        }
      }
    }

    console.log(`❌ Socket disconnected: ${socket.id}`);
  });
});

// ── Start server ──────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`🚀 Folio server running on port ${PORT}`);
});