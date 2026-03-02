/**
 * Global Error Handling Middleware
 */
const errorHandler = (err, req, res, next) => {
    console.error('[Error]:', err.stack || err.message);

    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    res.status(statusCode).json({
        status: 'error',
        error: {
            message: message,
            // Only include stack trace in development
            stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
        }
    });
};

module.exports = errorHandler;
