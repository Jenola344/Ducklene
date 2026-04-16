import { Router } from 'express';
import { OpenAI } from 'openai';
import { ethers } from 'ethers';

const router = Router();
const groq = new OpenAI({ 
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1" 
});
const provider = new ethers.JsonRpcProvider(process.env.ETH_RPC_URL || 'https://cloudflare-eth.com');

router.post('/', async (req, res) => {
  try {
    const { address } = req.body;
    if (!address) return res.status(400).json({ error: 'Contract address is required' });

    if (!ethers.isAddress(address)) {
        return res.status(400).json({ error: 'Invalid Ethereum address' });
    }

    // Try to get bytecode to see if it's a contract
    const code = await provider.getCode(address);
    if (code === '0x') {
        return res.status(400).json({ error: 'Address is not a contract' });
    }

    const prompt = `Analyze this smart contract bytecode/address: ${address}. 
    Provide a simplified explanation including:
    1. The likely purpose of the contract
    2. Major functions and permissions
    3. Potential security risks (e.g., owner privileges, minting functions)
    
    If you don't have the source code, infer from common patterns for this address if known, or explain what users should look for.`;

    const completion = await groq.chat.completions.create({
      messages: [
        { role: 'system', content: 'You are Ducklene, a smart contract expert.' },
        { role: 'user', content: prompt }
      ],
      model: 'llama-3.3-70b-versatile',
      max_tokens: 800
    });

    const explanation = completion.choices[0]?.message.content || 'Analysis failed';

    res.json({
        address,
        explanation,
        risks: explanation.toLowerCase().includes('risk') ? 'Potential risks detected' : 'Standard analysis generated'
    });
  } catch (error: any) {
    console.error('Contract API Error:', error);
    res.status(500).json({ error: 'Failed to explain contract' });
  }
});

export default router;


