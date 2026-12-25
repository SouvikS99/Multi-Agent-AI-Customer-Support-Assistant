const { ChatGroq } = require("@langchain/groq");

const supervisorPrompt = require("../prompts/supervisorPrompt");

const model = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: "llama-3.3-70b-versatile",
    temperature: 0
});

const validAgents = [
    "faq",
    "refund",
    "shipping",
    "warranty",
    "pricing",
    "product",
    "escalation"
];

async function chooseAgent(question, history = "") {

    const response = await model.invoke([
        {
            role: "system",
            content: supervisorPrompt
        },
        {
            role: "user",
            content: history
                ? `Conversation so far:\n${history}\n\nClassify this latest question:\n${question}`
                : question
        }
    ]);

    const output = response.content.trim().toLowerCase();

    const matched = validAgents.find(agent =>
        output.includes(agent)
    );

    return matched || "escalation";
}

module.exports = {

    chooseAgent

};