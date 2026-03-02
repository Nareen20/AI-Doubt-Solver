const Groq = require("groq-sdk");
require('dotenv').config();

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

async function testNomic() {
    try {
        const response = await groq.embeddings.create({
            model: "nomic-embed-text-v1_5",
            input: "Test text"
        });
        console.log("Success! Nomic works.");
        console.log(response.data[0].embedding.slice(0, 5));
    } catch (error) {
        console.error("Nomic failed:", error.message);
    }
}

testNomic();
