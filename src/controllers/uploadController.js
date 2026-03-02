const pdfService = require('../services/pdfService');
const embeddingService = require('../services/embeddingService');
const vectorService = require('../services/vectorService');
const { v4: uuidv4 } = require('uuid');

/**
 * Upload Controller - Handles document ingestion into the knowledge base.
 */
class UploadController {
    /**
     * POST /api/v1/upload
     * Ingests a PDF document.
     */
    async upload(req, res, next) {
        try {
            // Get file path from multer
            if (!req.file) {
                return res.status(400).json({
                    status: 'error',
                    message: 'PDF file is required'
                });
            }

            const filePath = req.file.path;

            // 1. Parse and chunk PDF
            const chunks = await pdfService.parseAndChunk(filePath);

            // 2. Generate embeddings
            const embeddings = await embeddingService.generateBatchEmbeddings(chunks);

            // 3. Prepare items for vector DB
            const items = chunks.map((chunk, index) => ({
                id: uuidv4(),
                vector: embeddings[index],
                content: chunk,
                metadata: {
                    source: req.file.originalname,
                    timestamp: new Date().toISOString()
                }
            }));

            // 4. Upsert to Vector DB
            await vectorService.upsert(items);

            return res.status(201).json({
                status: 'success',
                message: 'PDF uploaded and indexed successfully!',
                data: { chunksIngested: items.length }
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new UploadController();
