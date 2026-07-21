require("dotenv").config();

const { retrieve } = require("./atlasRetriever");

async function main() {

    const docs = await retrieve(

        "What is your refund policy?"

    );

    console.log(docs);

}

main();