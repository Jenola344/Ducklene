import { Router } from 'express';
import { OpenAI } from 'openai';
import { prisma } from '../index.js';
import { ethers } from 'ethers';

const router = Router();
const groq = new OpenAI({ 
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1" 
});
// Use a free public provider or environment rpc
const provider = new ethers.JsonRpcProvider(process.env.ETH_RPC_URL || 'https://cloudflare-eth.com');

router.post('/', async (req, res) => {
  try {
    const { address } = req.body;
    if (!address) return res.status(400).json({ error: 'Wallet address is required' });

    // Validate ethereum address
    if (!ethers.isAddress(address)) {
        return res.status(400).json({ error: 'Invalid Ethereum address' });
    }

    // Basic on-chain fetch: ETH Balance & transaction count
    const balance = await provider.getBalance(address);
    const ethBalance = ethers.formatEther(balance);
    const txCount = await provider.getTransactionCount(address);

    // AI analysis
    const prompt = `Analyze this wallet activity based on the following data:
    Balance: ${ethBalance} ETH
    Transaction Count: ${txCount}
    Address: ${address}
    
    Explain the activity of this wallet in simple language. Is it an active wallet? What can you infer?`;

    const completion = await groq.chat.completions.create({
      messages: [
        { role: 'system', content: 'You are Ducklene, an AI blockchain analyzer.' },
        { role: 'user', content: prompt }
      ],
      model: 'llama-3.3-70b-versatile',
      max_tokens: 500
    });

    const analysisResult = completion.choices[0]?.message.content || 'Unable to generate analysis';

    await prisma.walletAnalysis.create({
        data: {
            walletAddress: address,
            analysisData: analysisResult
        }
    });

    res.json({
        balance: ethBalance,
        transactions: txCount,
        analysis: analysisResult
    });
  } catch (error: any) {
    console.error('Wallet API Error:', error);
    res.status(500).json({ error: 'Failed to process wallet query' });
  }
});

export default router;


