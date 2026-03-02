const { Pinecone } = require("@pinecone-database/pinecone");
require("dotenv").config();

// Initialize Pinecone client
const pinecone = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
});

const indexName = process.env.PINECONE_INDEX_NAME || 'doubt-solver';

// Get index reference
const index = pinecone.index(indexName);

module.exports = {
    pinecone,
    index
};
