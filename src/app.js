const express = require('express');
const cors = require('cors');
const chatRoutes = require('./routes/chatRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Routes
app.use('/ask', chatRoutes);
app.use('/upload', uploadRoutes);

// Detailed API Versions (Optional/Scalability)
app.use('/api/v1/chat', chatRoutes);
app.use('/api/v1/upload', uploadRoutes);

// Root endpoint
app.get('/health', (req, res) => {
    res.json({ message: 'AI Doubt Solver API is running', version: '1.2.0' });
});

// Error Handling
app.use(errorHandler);

module.exports = app;
