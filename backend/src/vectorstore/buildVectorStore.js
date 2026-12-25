const {
MemoryVectorStore
} = require("langchain/vectorstores/memory");

const embeddings =
require("./embedding");

const {
loadPDFs
} = require("../loaders/pdfLoader");

const {
splitDocuments
} = require("./textSplitter");

async function buildVectorStore(){

console.log("Loading PDFs...");

const documents=
await loadPDFs();

console.log(
`${documents.length} PDFs loaded`
);

console.log("Splitting...");

const chunks=
await splitDocuments(documents);

console.log(
`${chunks.length} chunks created`
);

console.log("Generating embeddings...");

const vectorStore=
await MemoryVectorStore.fromDocuments(

chunks,

embeddings

);

console.log("Vector Store Ready");

return vectorStore;

}

module.exports={

buildVectorStore

};