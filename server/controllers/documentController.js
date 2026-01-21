const multer = require('multer');
const fs = require('fs');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const Document = require('../models/Document');

const upload = multer({ dest: 'uploads/' });
exports.uploadMiddleware = upload.single('file');

exports.upload = async (req, res) => {
  const buffer = fs.readFileSync(req.file.path);
  let content = buffer.toString();
  if (req.file.originalname.endsWith('.pdf')) {
    content = (await pdfParse(buffer)).text;
  }
  if (req.file.originalname.endsWith('.docx')) {
    content = (await mammoth.extractRawText({ buffer })).value;
  }
  const doc = await Document.create({
    fileName: req.file.originalname,
    filePath: req.file.path,
    content,
    uploadedBy: req.user._id
  });
  res.json(doc);
};
