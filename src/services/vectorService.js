const { index } = require("../config/pinecone");

/**
 * Vector Service - Integration with Pinecone Vector DB.
 * Handles storing and searching vector data.
 */
class VectorService {
    /**
     * Searches for top-k similar vectors in Pinecone.
     * @param {Array<number>} vector - The query embedding vector.
     * @param {number} topK - Number of results to return.
     * @returns {Promise<Array>} - List of matching documents/chunks.
     */
    async search(vector, topK = 5) {
        try {
            if (!vector || !Array.isArray(vector)) {
                throw new Error('Valid query vector is required');
            }

            const queryResponse = await index.query({
                vector: vector,
                topK: topK,
                includeMetadata: true,
            });

            return queryResponse.matches.map(match => ({
                content: match.metadata.content || match.metadata.text, // Supporting flexible metadata keys
                score: match.score,
                metadata: match.metadata
            }));
        } catch (error) {
            console.error('Error in VectorService.search:', error);
            throw new Error(`Pinecone search failed: ${error.message}`);
        }
    }

    /**
     * Upserts a batch of vectors with metadata.
     * @param {Array<Object>} items - List of { id, vector, content, metadata } objects.
     */
    async upsert(items) {
        try {
            if (!items || !items.length) {
                throw new Error('Items are required for upsert');
            }

            // Format items for Pinecone SDK
            const pineconeItems = items.map(item => ({
                id: item.id,
                values: item.vector,
                metadata: {
                    ...item.metadata,
                    content: item.content // Ensure content is in metadata for retrieval
                }
            }));

            const upsertResponse = await index.upsert(pineconeItems);
            return upsertResponse;
        } catch (error) {
            console.error('Error in VectorService.upsert:', error);
            throw new Error(`Pinecone upsert failed: ${error.message}`);
        }
    }
}

module.exports = new VectorService();
