const Groq = require('groq-sdk');
const knowledgeBase = require('../utils/knowledgeBase');

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

function searchKnowledgeBase(question) {
  const lowerQuestion = question.toLowerCase();
  let relevantSections = [];

  knowledgeBase.faqs.forEach(faq => {
    if (lowerQuestion.includes(faq.question.toLowerCase()) ||
        faq.question.toLowerCase().includes(lowerQuestion) ||
        faq.answer.toLowerCase().includes(lowerQuestion)) {
      relevantSections.push(`Q: ${faq.question}\nA: ${faq.answer}`);
    }
  });

  if (relevantSections.length === 0) {
    relevantSections = knowledgeBase.faqs.slice(0, 3).map(faq => 
      `Q: ${faq.question}\nA: ${faq.answer}`
    );
  }

  return relevantSections.join('\n\n');
}

exports.query = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) return res.status(400).json({ message: 'Question is required' });

    const relevantInfo = searchKnowledgeBase(question);

    const systemPrompt = `You are a helpful assistant for the Mini Blogging Platform. 
Use the following knowledge base information to answer user questions accurately and concisely:

${relevantInfo}

If the question is not covered in the knowledge base, politely say you can only answer questions about the blogging platform. Keep responses under 200 words.`;

    const completion = await groq.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: question }
      ],
      model: 'llama-3.1-8b-instant',
      temperature: 0.7,
      max_tokens: 500
    });

    const answer = completion.choices[0]?.message?.content;

    res.json({
      question,
      answer,
      timestamp: new Date()
    });
  } catch (error) {
    console.error('AI Query Error:', error);
    res.status(500).json({ 
      message: 'Failed to process AI query',
      error: error.message 
    });
  }
};
