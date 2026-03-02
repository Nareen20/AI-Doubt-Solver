/**
 * Utility for splitting text into manageable chunks for embedding and retrieval.
 * @param {string} text - The input text to chunk.
 * @param {number} size - Maximum characters per chunk.
 * @returns {Array<string>} - Array of text chunks.
 */
const chunkText = (text, size = 1000) => {
    if (!text) return [];

    const chunks = [];
    const normalizedText = text.replace(/\s+/g, ' ').trim();

    for (let i = 0; i < normalizedText.length; i += size) {
        chunks.push(normalizedText.substring(i, i + size));
    }

    return chunks;
};

module.exports = chunkText;
