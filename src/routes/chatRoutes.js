const express = require('express');
const chatController = require('../controllers/chatController');

const router = express.Router();

/**
 * Route for solving user doubts.
 * POST /api/v1/chat/solve
 */
router.post('/solve', (req, res, next) => chatController.solve(req, res, next));

/**
 * Frontend-friendly alias for /solve
 * POST /ask
 */
router.post('/', (req, res, next) => {
    // Map 'question' from frontend to 'query' for controller
    req.body.query = req.body.question;
    chatController.solve(req, res, next);
});

module.exports = router;