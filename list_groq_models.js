const Groq = require("groq-sdk");
require('dotenv').config();

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

async function listModels() {
    try {
        const models = await groq.models.list();
        console.log("Available Models:");
        models.data.forEach(model => {
            console.log(`- ${model.id}`);
        });
    } catch (error) {
        console.error("Error listing models:", error.message);
    }
}

listModels();
