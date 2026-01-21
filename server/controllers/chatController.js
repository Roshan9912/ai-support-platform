const Message = require('../models/Message');
const Document = require('../models/Document');
const { askAI } = require('../services/aiService');

exports.chat = async (req, res) => {
  const docs = await Document.find().limit(5);
  const reply = await askAI(req.body.message, docs);
  await Message.create({ sender: 'user', text: req.body.message, user: req.user._id });
  await Message.create({ sender: 'ai', text: reply, user: req.user._id });
  res.json({ reply });
};

exports.getMessages = async (req, res) => {
  res.json(await Message.find({ user: req.user._id }));
};
