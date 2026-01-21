const mongoose = require('mongoose');

const DocumentSchema = new mongoose.Schema({
  fileName: String,
  filePath: String,
  content: String,
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Document', DocumentSchema);
