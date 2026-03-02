const { HfInference } = require('@huggingface/inference');

/**
 * Embedding Service - Handles text vectorization using the official Hugging Face SDK.
 * Using the SDK ensures correct routing and task-specific (feature-extraction) logic.
 */
class EmbeddingService {
    constructor() {
        this.hf = new HfInference(process.env.HUGGINGFACE_API_KEY);
        this.model = 'sentence-transformers/all-MiniLM-L6-v2';
    }

    /**
     * Generates a vector embedding for a given text.
     */
    async generateEmbedding(text) {
        try {
            if (!text) throw new Error('Text input is required');

            const result = await this.hf.featureExtraction({
                model: this.model,
                inputs: text,
            });

            // SDK handles result formatting
            return result;
        } catch (error) {
            console.error('HF SDK Error (Single):', error.message);
            throw new Error(`HF Embedding failed: ${error.message}`);
        }
    }

    /**
     * Generates embeddings for multiple chunks.
     */
    async generateBatchEmbeddings(chunks) {
        try {
            if (!chunks || !chunks.length) throw new Error('Chunks are required');

            const result = await this.hf.featureExtraction({
                model: this.model,
                inputs: chunks,
            });

            return result;
        } catch (error) {
            console.error('HF SDK Error (Batch):', error.message);
            throw new Error(`Hugging Face Batch Embedding failed: ${error.message}`);
        }
    }
}

module.exports = new EmbeddingService();