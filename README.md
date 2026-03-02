# AI Doubt Solver - Premium Hybrid Edition

A production-level AI Doubt Solver with a **Premium UI** and a high-performance **Hybrid RAG Architecture**.

## 🚀 Architecture

The project uses a split-AI strategy for maximum performance:
- **Embeddings**: Powered by **Hugging Face** (`all-MiniLM-L6-v2`) for accurate semantic search.
- **Fast Chat**: Powered by **Groq** (`llama-3.3-70b-versatile`) for near-instant answers.
- **Layered Structure**: Follows a strict separation of Routes, Controllers, and Services.

## ✨ Features
- **Modern Premium UI**: Sleek dark mode design with glassmorphism and responsiveness.
- **Instant Answers**: Leveraging Groq's LPU acceleration.
- **Smart Retrieval**: Context-aware answering using Pinecone Vector DB.
- **PDF Ingestion**: Automatic chunking and indexing of your study materials.

## 🛠️ Tech Stack
- **Backend**: Node.js & Express
- **LLM**: Groq (Llama 3.3)
- **Embeddings**: Hugging Face SDK
- **Vector DB**: Pinecone
- **Frontend**: Vanilla HTML/CSS/JS (Modern Design)

## 🚦 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Create a `.env` file with the following:
   ```env
   HUGGINGFACE_API_KEY=your_key
   GROQ_API_KEY=your_key
   PINECONE_API_KEY=your_key
   PINECONE_INDEX_NAME=your_index
   PINECONE_REGION=your_region
   ```

3. **Seed Data (Optional)**:
   ```bash
   node src/services/seedData.js
   ```

4. **Run the Server**:
   ```bash
   npm run dev
   ```

## 📡 API Endpoints
- `POST /ask`: Primary chat endpoint.
- `POST /upload`: PDF ingestion endpoint.
- `GET /health`: System health check.
