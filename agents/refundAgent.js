const { createAgent } = require("./agentFactory");

const refundPrompt = require("../prompts/refundPrompt");

module.exports = createAgent(refundPrompt);