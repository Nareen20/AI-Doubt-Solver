const ragService = require('../services/ragService');

/**
 * Chat Controller - Handles user queries for solving doubts.
 */
class ChatController {
    /**
     * POST /api/v1/chat/solve
     */
    async solve(req, res, next) {
        try {
            const { query } = req.body;

            if (!query) {
                return res.status(400).json({
                    status: 'error',
                    message: 'Query is required'
                });
            }

            const answer = await ragService.solveDoubt(query);

            return res.status(200).json({
                status: 'success',
                data: { query, answer }
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new ChatController();
