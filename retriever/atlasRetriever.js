const { MongoClient } = require("mongodb");
const { embedText } = require("../vectorstore/embeddingModel");

let client;

async function getClient() {

    if (!client) {

        client = new MongoClient(process.env.MONGO_URI);

        await client.connect();

        console.log("Atlas Connected");

    }

    return client;

}

async function retrieve(question, limit = 5) {

    const mongo = await getClient();

    const db = mongo.db("CustomerSupportAI");

    const collection = db.collection("knowledge");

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

retrieve

};