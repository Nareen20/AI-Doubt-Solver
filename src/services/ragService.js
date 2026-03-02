const embeddingService = require('./embeddingService');
const vectorService = require('./vectorService');
const groq = require('../config/groq');

/**
 * RAG Service - Coordinates Retrieval-Augmented Generation using Groq.
 */
class RagService {
  constructor() {
    this.chatModel = process.env.GROQ_CHAT_MODEL || 'llama-3.3-70b-versatile';
  }

  /**
   * Solves a doubt using RAG flow.
   * @param {string} query - The user's question.
   * @returns {Promise<string>} - The AI-generated answer.
   */
  async solveDoubt(query) {
    try {
      if (!query) {
        throw new Error('Query is required');
      }

      // 1. Generate embedding for the query
      const queryEmbedding = await embeddingService.generateEmbedding(query);

      // 2. Search for relevant context in Pinecone Vector DB
      const relevantContexts = await vectorService.search(queryEmbedding, 3);

      const contextText = relevantContexts
        .map(item => item.content)
        .join('\n\n');

      // 3. Generate response using Groq
      const response = await groq.chat.completions.create({
        model: this.chatModel,
        messages: [
          { role: 'system', content: 'You are an expert AI Doubt Solver. Use the provided context to answer the user\'s query accurately and concisely.' },
          { role: 'user', content: `Context:\n${contextText}\n\nQuestion: ${query}` }
        ],
        temperature: 0.7,
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Error in RagService.solveDoubt:', error);
      throw new Error(`Failed to solve doubt via Groq: ${error.message}`);
    }
  }
}

module.exports = new RagService();
