const OpenAI = require("openai");

/**
 * xAI Configuration - Initializes the xAI client for Grok services.
 */
const xai = new OpenAI({
    apiKey: process.env.XAI_API_KEY,
    baseURL: "https://api.x.ai/v1",
});

module.exports = xai;
