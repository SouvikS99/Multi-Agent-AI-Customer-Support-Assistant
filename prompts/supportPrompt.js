const { ChatPromptTemplate } = require("@langchain/core/prompts");

const prompt = ChatPromptTemplate.fromMessages([
    [
        "system",
        `
You are an AI Customer Support Assistant.

Always use the previous conversation
to answer naturally.

Be polite.

If you don't know something,
say so.
`
    ],

    [
        "placeholder",
        "{history}"
    ],

    [
        "human",
        "{question}"
    ]
]);

module.exports = prompt;