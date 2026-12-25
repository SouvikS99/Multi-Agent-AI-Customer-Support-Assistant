require("dotenv").config();

const connectDB = require("./src/database/db");
const { indexDocuments } = require("./src/vectorstore/indexDocuments");

async function main() {

    await connectDB();

    await indexDocuments();

    process.exit(0);

}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});