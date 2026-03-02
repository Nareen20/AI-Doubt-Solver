const Groq = require("groq-sdk");

/**
 * Groq Configuration - Initializes the Groq client.
 */
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

module.exports = groq;
