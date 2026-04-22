const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const {
  createDocument,
  getMyDocuments,
  getDocument,
  updateDocument,
  deleteDocument,
  getDocumentByReadToken,
  getDocumentByWriteToken,
  regenerateTokens,
} = require("../controllers/documentController");

// ── Share link routes (public, no auth needed) ──────────────────────────────
// IMPORTANT: these must come BEFORE /:id routes to avoid "view" being treated as an id
router.get("/view/:readToken", getDocumentByReadToken);
router.get("/edit/:writeToken", getDocumentByWriteToken);

// ── Private routes (JWT required) ───────────────────────────────────────────
router.post("/", protect, createDocument);
router.get("/", protect, getMyDocuments);
router.get("/:id", protect, getDocument);
router.put("/:id", protect, updateDocument);
router.delete("/:id", protect, deleteDocument);
router.post("/:id/regenerate-tokens", protect, regenerateTokens);

module.exports = router;