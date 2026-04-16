const mongoose = require('mongoose');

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
  readToken: {
    type: String,
  },
  writeToken: {
    type: String,
  },
}, { timestamps: true });

module.exports = mongoose.model('Document', documentSchema);