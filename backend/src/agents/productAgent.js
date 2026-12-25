const { createAgent } = require("./agentFactory");

const productPrompt = require("../prompts/productPrompt");

module.exports = createAgent(productPrompt);