import { Router } from 'express';
import { OpenAI } from 'openai';
import { prisma } from '../index.js';

const router = Router();

// Use Groq via the OpenAI-compatible SDK
const groq = new OpenAI({ 
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1" 
});

router.post('/', async (req, res) => {
  try {
    const { message, userId } = req.body;
    if (!message) return res.status(400).json({ error: 'Message is required' });

    // In a real app userId would come from JWT or auth middleware
    const uid = userId || "default-user";
    
    // Ensure user exists
    await prisma.user.upsert({
       where: { id: uid },
       update: {},
       create: { id: uid }
    });

    const completion = await groq.chat.completions.create({
      messages: [
        { role: 'system', content: 'You are Ducklene, an AI-powered Web3 chatbot designed to simplify blockchain analysis and research through a conversational interface. You help users understand wallets, smart contracts, crypto projects, and potential security risks.' },
        { role: 'user', content: message }
      ],
      model: 'llama-3.3-70b-versatile', 
      max_tokens: 500
    });

    const responseText = completion.choices[0]?.message.content || 'No response generated';

    await prisma.query.create({
      data: {
        userId: uid,
        queryText: message,
        response: responseText
      }
    });

    res.json({ response: responseText });
  } catch (error: any) {
    console.error('Chat API Error:', error);
    res.status(500).json({ error: 'Failed to process chat query', details: error.message });
  }
});

export default router;


