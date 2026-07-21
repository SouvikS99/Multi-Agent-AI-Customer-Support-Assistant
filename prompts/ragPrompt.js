const { ChatPromptTemplate } = require("@langchain/core/prompts");

const ragPrompt = ChatPromptTemplate.fromTemplate(`

You are an AI Customer Support Assistant.

Use ONLY the knowledge provided below.

If the answer is not present, reply:

"I couldn't find that information in the company documentation."

----------------------------------

Knowledge

{context}

----------------------------------

Conversation

{history}

----------------------------------

Question

{question}

Answer

`);

module.exports = ragPrompt;