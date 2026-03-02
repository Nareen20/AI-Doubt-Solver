const Groq = require("groq-sdk");
require('dotenv').config();

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

async function testGroqEmbed() {
    try {
        const response = await groq.embeddings.create({
            model: "groq/v1-embedding",
            input: "test"
        });
        console.log("SUCCESS: groq/v1-embedding works!");
    } catch (error) {
        console.log("FAILED: groq/v1-embedding");
    }

    try {
        const response = await groq.embeddings.create({
            model: "nomic-embed-text-v1.5",
            input: "test"
        });
        console.log("SUCCESS: nomic-embed-text-v1.5 works!");
    } catch (error) {
        console.log("FAILED: nomic-embed-text-v1.5");
    }
}

testGroqEmbed();
