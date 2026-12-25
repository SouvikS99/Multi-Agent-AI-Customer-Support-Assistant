const { getDatabase } = require("../config/mongoClient");
const { embedText } = require("../vectorstore/embeddingModel");

async function retrieveDocuments(question, limit = 5) {

    const db = await getDatabase();   // <-- await is required

    const collection = db.collection("knowledges");

    const embedding = await embedText(question);

    const pipeline = [
        {
            $vectorSearch: {
                index: "knowledge_index",
                path: "embedding",
                queryVector: embedding,
                numCandidates: 100,
                limit
            }
        },
        {
            $project: {
                text: 1,
                source: 1,
                page: 1,
                score: {
                    $meta: "vectorSearchScore"
                }
            }
        }
    ];

    return await collection.aggregate(pipeline).toArray();
}

module.exports = {
    retrieveDocuments
};