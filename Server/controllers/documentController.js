const Document = require("../models/Document");

// @route   POST /api/documents
// @access  Private — logged in users only
const createDocument = async (req, res) => {
  try {
    const { title } = req.body;

    const doc = await Document.create({
      title: title || "Untitled Document",
      owner: req.user._id,
      content: "",
    });

    res.status(201).json({ message: "Document created", document: doc });
  } catch (error) {
    console.error("Create doc error:", error.message);
    res.status(500).json({ message: "Failed to create document" });
  }
};

// @route   GET /api/documents
// @access  Private — returns all docs owned by the logged-in user
const getMyDocuments = async (req, res) => {
  try {
    const docs = await Document.find({ owner: req.user._id })
      .select("title createdAt updatedAt readToken writeToken")
      .sort({ updatedAt: -1 });

    res.status(200).json({ documents: docs });
  } catch (error) {
    console.error("Get docs error:", error.message);
    res.status(500).json({ message: "Failed to fetch documents" });
  }
};

// @route   GET /api/documents/:id
// @access  Private — owner only (full data)
const getDocument = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id).populate(
      "owner",
      "name email avatar"
    );

    if (!doc) return res.status(404).json({ message: "Document not found" });

    // Only owner can access via this route
    if (doc.owner._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json({ document: doc });
  } catch (error) {
    console.error("Get doc error:", error.message);
    res.status(500).json({ message: "Failed to fetch document" });
  }
};

// @route   PUT /api/documents/:id
// @access  Private — owner only
const updateDocument = async (req, res) => {
  try {
    const { title, content } = req.body;

    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Document not found" });

    if (doc.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Only the owner can update this document" });
    }

    if (title !== undefined) doc.title = title;
    if (content !== undefined) doc.content = content;

    await doc.save();

    res.status(200).json({ message: "Document updated", document: doc });
  } catch (error) {
    console.error("Update doc error:", error.message);
    res.status(500).json({ message: "Failed to update document" });
  }
};

// @route   DELETE /api/documents/:id
// @access  Private — owner only
const deleteDocument = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Document not found" });

    if (doc.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Only the owner can delete this document" });
    }

    await doc.deleteOne();
    res.status(200).json({ message: "Document deleted" });
  } catch (error) {
    console.error("Delete doc error:", error.message);
    res.status(500).json({ message: "Failed to delete document" });
  }
};

// ─── Share link access (Phase 3 foundation) ────────────────────────────────

// @route   GET /api/documents/view/:readToken
// @access  Anyone with the read link
const getDocumentByReadToken = async (req, res) => {
  try {
    const doc = await Document.findOne({ readToken: req.params.readToken })
      .select("title content owner createdAt updatedAt")
      .populate("owner", "name avatar");

    if (!doc) return res.status(404).json({ message: "Document not found or link is invalid" });

    res.status(200).json({
      document: doc,
      access: "read", // tells frontend what this user can do
    });
  } catch (error) {
    console.error("Read token error:", error.message);
    res.status(500).json({ message: "Failed to fetch document" });
  }
};

// @route   GET /api/documents/edit/:writeToken
// @access  Anyone with the write/edit link
const getDocumentByWriteToken = async (req, res) => {
  try {
    const doc = await Document.findOne({ writeToken: req.params.writeToken })
      .select("title content owner readToken writeToken createdAt updatedAt")
      .populate("owner", "name avatar");

    if (!doc) return res.status(404).json({ message: "Document not found or link is invalid" });

    res.status(200).json({
      document: doc,
      access: "write", // tells frontend this user can edit + chat
    });
  } catch (error) {
    console.error("Write token error:", error.message);
    res.status(500).json({ message: "Failed to fetch document" });
  }
};

// @route   POST /api/documents/:id/regenerate-tokens
// @access  Private — owner only (in case they want to revoke old links)
const regenerateTokens = async (req, res) => {
  try {
    const { nanoid } = require("nanoid");
    const doc = await Document.findById(req.params.id);

    if (!doc) return res.status(404).json({ message: "Document not found" });

    if (doc.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Only the owner can regenerate tokens" });
    }

    doc.readToken = nanoid(16);
    doc.writeToken = nanoid(16);
    await doc.save();

    res.status(200).json({
      message: "Share links regenerated — old links are now invalid",
      readToken: doc.readToken,
      writeToken: doc.writeToken,
    });
  } catch (error) {
    console.error("Regen tokens error:", error.message);
    res.status(500).json({ message: "Failed to regenerate tokens" });
  }
};

module.exports = {
  createDocument,
  getMyDocuments,
  getDocument,
  updateDocument,
  deleteDocument,
  getDocumentByReadToken,
  getDocumentByWriteToken,
  regenerateTokens,
};