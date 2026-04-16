# Ducklene – AI-Powered Web3 Intelligence

Ducklene is a production-ready Web3 chatbot designed to simplify blockchain analysis. By combining Large Language Models (LLMs) with real-time blockchain data retrieval, Ducklene converts complex on-chain information into clear, human-readable insights.

## 🚀 Features

- **Wallet Analysis**: Get instant breakdowns of token holdings, ETH balances, and transaction history.
- **Smart Contract Explanation**: Understand any smart contract's purpose, functions, and permissions in plain English.
- **Scam Detection**: Identify potential risks, honeypots, and rugpull indicators.
- **Crypto Research**: Generate comprehensive summaries of projects and ecosystems.
- **Portfolio Insights**: Get high-level analysis of asset concentration and ecosystem exposure.

## 🏗️ Architecture

Ducklene follows a modular architecture:

1.  **Frontend (Next.js 14)**: A modern, responsive chat interface built with TailwindCSS, Framer Motion, and Radix UI.
2.  **Backend (Node.js/Express)**: A robust TypeScript API that coordinates between blockchain providers, AI services, and the database.
3.  **AI Layer (OpenAI)**: Uses specialized prompts and context logic to interpret raw blockchain data.
4.  **Data Layer (Prisma/PostgreSQL)**: Stores user interaction history and analysis logs.
5.  **Smart Contract (Solidity)**: An on-chain registry for storing analysis hashes to ensure data integrity.

## 🛠️ Tech Stack

- **Frontend**: Next.js, TypeScript, Tailwind CSS, Framer Motion, Lucide.
- **Backend**: Express, TypeScript, Prisma, Ethers.js, OpenAI SDK.
- **Database**: PostgreSQL.
- **Blockchain**: Solidity, Ethers.js.

## 🚦 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- PostgreSQL database
- OpenAI API Key

### 2. Backend Setup
```bash
cd backend
npm install
# Copy .env.example to .env and fill in your keys
npx prisma generate
npx prisma db push # To sync schema with your DB
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 📖 API Documentation

### POST `/api/chat`
- **Body**: `{ "message": "string", "userId": "optional_uuid" }`
- **Returns**: AI generated response to the query.

### POST `/api/analyze-wallet`
- **Body**: `{ "address": "0x..." }`
- **Returns**: Balance, transaction count, and AI behavioral analysis.

### POST `/api/explain-contract`
- **Body**: `{ "address": "0x..." }`
- **Returns**: Purpose, function breakdown, and risk assessment.

### POST `/api/research-project`
- **Body**: `{ "projectName": "name" }`
- **Returns**: Comprehensive project summary.

## 🛡️ Security
Ducklene uses input validation for all wallet addresses and contract interactions. Note that AI-generated responses are for informational purposes and do not constitute financial advice.

---
Built with ❤️ by the Ducklene Team.
