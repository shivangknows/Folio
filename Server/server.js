 require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const connectDB = require("./config/db");

// ── Routes ────────────────────────────────────────────────────────────────────
const authRoutes = require("./routes/auth");
const documentRoutes = require("./routes/documents");

// ── Connect DB ────────────────────────────────────────────────────────────────
connectDB();

// ── App setup ─────────────────────────────────────────────────────────────────
const app = express();
const httpServer = http.createServer(app);

// ── Socket.IO ─────────────────────────────────────────────────────────────────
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
        callback(new Error("CORS not allowed"));
      }
    },
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      if (
        origin.startsWith("http://localhost:") ||
        origin.startsWith("http://127.0.0.1:")
      ) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);
app.use(express.json());

// ── REST API Routes ───────────────────────────────────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api/documents", documentRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ── Socket.IO events ──────────────────────────────────────────────────────────
const activeRooms = {};

io.on("connection", (socket) => {
  console.log(`🔌 Socket connected: ${socket.id}`);

  socket.on("join-document", ({ documentId, user, access }) => {
    socket.join(documentId);
    socket.data.documentId = documentId;
    socket.data.user = user;
    socket.data.access = access;

    if (!activeRooms[documentId]) activeRooms[documentId] = [];
    activeRooms[documentId] = activeRooms[documentId].filter(
      (u) => u.socketId !== socket.id
    );
    activeRooms[documentId].push({
      socketId: socket.id,
      name: user.name,
      color: user.color || "#378ADD",
      access,
    });

    io.to(documentId).emit("document-users", activeRooms[documentId]);
    socket.to(documentId).emit("user-joined", { name: user.name, color: user.color });
    console.log(`📄 ${user.name} joined doc ${documentId} as [${access}]`);
  });

  socket.on("send-edit", ({ documentId, delta }) => {
    if (socket.data.access === "read") return;
    socket.to(documentId).emit("receive-edit", { delta });
  });

  socket.on("send-chat-message", ({ documentId, message }) => {
    const user = socket.data.user;
    if (!user) return;
    const chatMessage = {
      sender: { name: user.name, color: user.color || "#378ADD" },
      text: message,
      sentAt: new Date().toISOString(),
    };
    io.to(documentId).emit("receive-chat-message", chatMessage);
  });

  socket.on("cursor-move", ({ documentId, position }) => {
    socket.to(documentId).emit("cursor-update", {
      socketId: socket.id,
      user: socket.data.user,
      position,
    });
  });

  socket.on("disconnect", () => {
    const { documentId, user } = socket.data;
    if (documentId && activeRooms[documentId]) {
      activeRooms[documentId] = activeRooms[documentId].filter(
        (u) => u.socketId !== socket.id
      );
      if (activeRooms[documentId].length === 0) {
        delete activeRooms[documentId];
      } else {
        io.to(documentId).emit("document-users", activeRooms[documentId]);
        if (user) io.to(documentId).emit("user-left", { name: user.name });
      }
    }
    console.log(`❌ Socket disconnected: ${socket.id}`);
  });
});

// ── Start server ──────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
  console.log(`Folio server running on port ${PORT}`);
});

httpServer.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(` Port ${PORT} is already in use.`);
    console.error(` Run this to fix it: Stop-Process -Name node -Force`);
    console.error(`   Then restart the server.`);
    process.exit(1); // ← exit cleanly instead of looping forever
  } else {
    console.error("Server error:", err);
    process.exit(1);
  }
});