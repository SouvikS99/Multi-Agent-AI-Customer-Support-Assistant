const { ChatGroq } = require("@langchain/groq");

const { retrieveDocuments } = require("../retriever/retriever");

const model = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: "llama-3.3-70b-versatile",
    temperature: 0.2
});

function createAgent(systemPrompt) {

    return {

        async execute(question, history = "") {

            // Retrieve relevant docs
            const docs = await retrieveDocuments(question);

            const context = docs
                .map(doc => doc.text)
                .join("\n\n");

            const prompt = `

${systemPrompt}

Conversation History:
${history}

Knowledge Base:
${context}

Customer Question:
${question}

Answer ONLY using the knowledge base.
If the answer is unavailable, say you don't know.

`;

            const response = await model.invoke(prompt);

            return {

                answer: response.content,

                sources: docs

            };

        }

    };

}

module.exports = {

    createAgent

};