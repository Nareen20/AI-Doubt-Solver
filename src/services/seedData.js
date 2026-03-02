const { index } = require("../config/pinecone");
const embeddingService = require("./embeddingService");

/**
 * Seed script to populate Pinecone with sample academic data.
 * This script generates embeddings for the sample text and upserts them.
 */
async function seed() {
    try {
        console.log("Generating embeddings for sample data...");

        const sampleData = [
            {
                id: "binary-search-1",
                text: "Binary search is an algorithm that works on sorted arrays. It divides the search space in half each time.",
                metadata: { subject: "DSA" }
            },
            {
                id: "time-complexity-1",
                text: "Binary search has a time complexity of O(log n).",
                metadata: { subject: "DSA" }
            }
        ];

        // Generate embeddings for each piece of text
        const texts = sampleData.map(d => d.text);
        const embeddings = await embeddingService.generateBatchEmbeddings(texts);

        // Prepare items for Pinecone upsert
        const items = sampleData.map((data, index) => ({
            id: data.id,
            values: embeddings[index],
            metadata: {
                ...data.metadata,
                content: data.text // Storing original text in metadata for retrieval
            }
        }));

        console.log(`Upserting ${items.length} items into Pinecone...`);
        await index.upsert(items);

        console.log("Data inserted successfully!");
    } catch (error) {
        console.error("Error during seeding:", error);
        process.exit(1);
    }
}

seed();
