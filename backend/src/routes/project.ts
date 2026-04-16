import { Router } from 'express';
import { OpenAI } from 'openai';

const router = Router();
const groq = new OpenAI({ 
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1" 
});

router.post('/', async (req, res) => {
  try {
    const { projectName } = req.body;
    if (!projectName) return res.status(400).json({ error: 'Project name is required' });

    const prompt = `Provide a comprehensive research summary for the crypto project: ${projectName}.
    Include:
    1. Project objectives
    2. Underlying technology
    3. Ecosystem role
    4. Potential use cases
    5. Recent developments if known`;

    const completion = await groq.chat.completions.create({
      messages: [
        { role: 'system', content: 'You are Ducklene, a crypto research assistant.' },
        { role: 'user', content: prompt }
      ],
      model: 'llama-3.3-70b-versatile',
      max_tokens: 1000
    });

    const research = completion.choices[0]?.message.content || 'Research failed';

    res.json({
        project: projectName,
        research
    });
  } catch (error: any) {
    console.error('Project Research API Error:', error);
    res.status(500).json({ error: 'Failed to research project' });
  }
});

export default router;


