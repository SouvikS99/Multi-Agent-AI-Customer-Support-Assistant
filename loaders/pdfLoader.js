const fs = require("fs");
const path = require("path");
const { PDFLoader } = require("@langchain/community/document_loaders/fs/pdf");

async function loadDocuments() {

    const folderPath = path.join(process.cwd(), "knowledge_base");

    const files = fs.readdirSync(folderPath);

    let documents = [];

    for (const file of files) {

        if (!file.endsWith(".pdf")) continue;

        console.log(`Loading ${file}`);

        const loader = new PDFLoader(
            path.join(folderPath, file)
        );

        const docs = await loader.load();

        docs.forEach(doc => {

            doc.metadata.source = file;

        });

        documents.push(...docs);

    }

    return documents;

}

module.exports = {

    loadDocuments

};