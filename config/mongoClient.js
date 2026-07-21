const { MongoClient } = require("mongodb");

let client;
let database;

async function connectMongoClient() {

    if (database) {
        return database;
    }

    client = new MongoClient(process.env.MONGO_URI);

    await client.connect();

    database = client.db("customersupportdb");

    console.log("MongoDB Atlas Connected");

    return database;
}

async function getDatabase() {

    if (!database) {
        await connectMongoClient();
    }

    return database;
}

async function closeMongoClient() {

    if (client) {
        await client.close();
        console.log("MongoDB Client Closed");
    }
}

module.exports = {
    connectMongoClient,
    getDatabase,
    closeMongoClient
};