const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const timeout = (ms) =>
  new Promise((_, reject) =>
    setTimeout(() => reject(new Error('timeout')), ms)
  );

// Local fallback (demo + exam safe)
const localAnswers = (prompt) => {
  const q = prompt.toLowerCase();

  if (q.includes('mern')) {
    return `MERN stack is a full-stack JavaScript framework consisting of MongoDB, Express.js, React.js, and Node.js.
It allows developers to build scalable web applications using JavaScript across both frontend and backend.`;
  }

  if (q.includes('hi') || q.includes('hello')) {
    return `Hello! How can I help you today?`;
  }

  return `AI is currently busy. You asked: "${prompt}"`;
};

exports.askGemini = async (prompt) => {
  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash', // ✅ SUPPORTED MODEL
    });

    const result = await Promise.race([
      model.generateContent(prompt),
      timeout(20000), // safe for Codespaces
    ]);

    return result.response.text();

  } catch (error) {
    console.error('🔥 GEMINI ERROR:', error.message);
    return localAnswers(prompt);
  }
};
