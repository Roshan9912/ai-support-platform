const Message = require('../models/Message');
const Document = require('../models/Document');
const { askGemini } = require('../services/geminiService');

exports.sendMessage = async (req, res) => {
  try {
    const { message } = req.body;

    // Fetch documents
    const docs = await Document.find({}).limit(5);

    let prompt;

    // 🔥 ONLY USE DOCUMENT MODE IF DOCS EXIST
    if (docs.length > 0) {
      const docText = docs
        .map(d => d.content)
        .filter(Boolean)
        .join('\n---\n');

      // If docs exist BUT text is empty → fallback
      if (docText.trim().length === 0) {
        prompt = message;
      } else {
        prompt = `
Use the following company documents to answer the question.

Documents:
${docText}

User Question:
${message}
`;
      }
    } else {
      // 🔥 NORMAL CHAT MODE
      prompt = message;
    }

    const reply = await askGemini(prompt);

    res.json({ reply });
  } catch (err) {
    console.error('CHAT ERROR:', err);
    res.status(500).json({
      reply: 'Sorry, I am unable to respond right now.',
    });
  }
};


exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find({ user: req.user._id }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
};
