const pdf = require('pdf-parse');
const fs = require('fs');
const chunkText = require('../utils/chunkText');

/**
 * PDF Service - Handles extraction and chunking of text from PDF files.
 */
class PdfService {
    /**
     * Parses a PDF file and returns its text content in chunks.
     * @param {string} filePath - Path to the PDF file.
     * @returns {Promise<Array<string>>} - Array of text chunks.
     */
    async parseAndChunk(filePath) {
        try {
            if (!fs.existsSync(filePath)) {
                throw new Error(`File not found: ${filePath}`);
            }
            const dataBuffer = fs.readFileSync(filePath);
            const data = await pdf(dataBuffer);

            if (!data || !data.text) {
                throw new Error('Could not extract text from PDF');
            }

            return chunkText(data.text);
        } catch (error) {
            console.error('Error in PdfService.parseAndChunk:', error);
            throw new Error(`Failed to process PDF: ${error.message}`);
        }
    }

    /**
     * Legacy support for extractText if needed elsewhere
     */
    async extractText(filePath) {
        const dataBuffer = fs.readFileSync(filePath);
        const data = await pdf(dataBuffer);
        return data.text;
    }
}

module.exports = new PdfService();