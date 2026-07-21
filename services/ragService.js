const {

retrieveDocuments

} = require("../retriever/retriever");

const {

generate

} = require("../chains/ragChain");

async function ask(question,conversationHistory){

    const docs = await retrieveDocuments(question);

    const context = docs

        .map(doc => doc.text)

        .join("\n\n");

    const answer = await generate(

        context,

        conversationHistory,

        question

    );

    return {

        answer,

        sources: docs

    };

}

module.exports = {

ask

};