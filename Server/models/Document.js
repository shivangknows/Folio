const mongoose = require('mongoose');
const { nanoid } = require('nanoid');

const chatMessageSchema = new mongoose.Schema({
  senderName: {
    type: String,
    required: true,
  },
  senderColor: {
    type: String,
    default: '#378ADD',
  },
  text: {
    type: String,
    required: true,
    maxlength: 1000,
  },
  sentAt: {
    type: Date,
    default: Date.now,
  },
});

const documentSchema = new mongoose.Schema({
  title: {
    type: String,
    default: 'Untitled Document',
  },
  content: {
    type: String,
    default: '',
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },

  // auto-generated on creation — no need to set these manually
  readToken: {
    type: String,
    default: () => nanoid(16),
    unique: true,
  },
  writeToken: {
    type: String,
    default: () => nanoid(16),
    unique: true,
  },

  // in-doc chat messages (capped at 200 to avoid bloat)
  chat: {
    type: [chatMessageSchema],
    default: [],
  },

}, { timestamps: true });

// keep chat from growing forever
documentSchema.pre('save', function (next) {
  if (this.chat.length > 200) {
    this.chat = this.chat.slice(-200);
  }
  next();
});

module.exports = mongoose.model('Document', documentSchema);