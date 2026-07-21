const { loadDocuments } = require("../loaders/pdfLoader");
const { splitDocuments } = require("./textSplitter");
const { embedText } = require("./embeddingModel");

const Knowledge = require("../models/Knowledge");

async function indexDocuments() {

    console.log("Loading PDFs...");

    const docs = await loadDocuments();

    console.log(`Loaded ${docs.length} pages`);

    const chunks = await splitDocuments(docs);

    console.log(`Created ${chunks.length} chunks`);

    const documents = [];

    for (const chunk of chunks) {

        const embedding = await embedText(chunk.pageContent);

        documents.push({
            text: chunk.pageContent,
            source: chunk.metadata.source,
            page: chunk.metadata.loc?.pageNumber || 1,
            embedding
        });

    }

    await Knowledge.deleteMany({});

    await Knowledge.insertMany(documents);

    console.log("Knowledge Base Indexed Successfully");

}

module.exports = {

    indexDocuments

};