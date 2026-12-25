const { createAgent } = require("./agentFactory");

const faqPrompt = require("../prompts/faqPrompt");

module.exports = createAgent(faqPrompt);