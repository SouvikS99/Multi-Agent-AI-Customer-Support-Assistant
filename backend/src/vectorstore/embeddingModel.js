const { pipeline } = require("@xenova/transformers");

let extractor;

async function getEmbeddingModel() {

    if (!extractor) {

        console.log("Loading embedding model...");

        extractor = await pipeline(

            "feature-extraction",

            "Xenova/all-MiniLM-L6-v2"

        );

    }

    return extractor;

}

async function embedText(text) {

    const model = await getEmbeddingModel();

    const output = await model(text, {

        pooling: "mean",

        normalize: true

    });

    return Array.from(output.data);

}

module.exports = {

    embedText

};