const prompt = require("../prompts/supportPrompt");

const model = require("../config/groq");

const { StringOutputParser } = require("@langchain/core/output_parsers");

const parser = new StringOutputParser();

const chatChain = prompt

.pipe(model)

.pipe(parser);

module.exports = chatChain;