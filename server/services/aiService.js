const OpenAI = require('openai');
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

exports.askAI = async (question, docs) => {
  const context = docs.map(d => d.content).join('\n');
  const response = await client.chat.completions.create({
    model: 'gpt-5-mini',
    messages: [
      { role: 'system', content: `Answer using company docs:\n${context}` },
      { role: 'user', content: question }
    ]
  });
  return response.choices[0].message.content;
};
