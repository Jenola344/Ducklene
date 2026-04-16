import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import chatRoutes from './routes/chat.js';
import walletRoutes from './routes/wallet.js';
import contractRoutes from './routes/contract.js';
import projectRoutes from './routes/project.js';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
console.log('OPENAI_API_KEY:', process.env.OPENAI_API_KEY ? 'Present' : 'MISSING');
const port = process.env.PORT || 8000;


app.use(cors());
app.use(express.json());

// Routes
app.use('/api/chat', chatRoutes);
app.use('/api/analyze-wallet', walletRoutes);
app.use('/api/explain-contract', contractRoutes);
app.use('/api/research-project', projectRoutes);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.listen(port, () => {
  console.log(`Ducklene backend running on port ${port}`);
});

export { prisma };
