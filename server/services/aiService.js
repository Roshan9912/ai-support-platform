const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Limit document size (VERY IMPORTANT)
const MAX_CHARS = 12000;

const buildPrompt = (question, documents) => {
  const docsText = documents
    .map(d => d.content || '')
    .join('\n---\n')
    .slice(0, MAX_CHARS);

  return `
You are a customer support assistant.
Answer ONLY using the provided company documents.
If the answer is not found, say: "Information not available in company documents."

COMPANY DOCUMENTS:
${docsText}

USER QUESTION:
${question}
`;
};

exports.askAI = async (question, documents = []) => {
  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash'
    });

    const prompt = buildPrompt(question, documents);

    const result = await model.generateContent(prompt);

    return result.response.text();
  } catch (error) {
    console.error('❌ GEMINI ERROR:', error);
    throw error; // let controller handle it
  }
};
