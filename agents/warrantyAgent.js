const { createAgent } = require("./agentFactory");

const warrantyPrompt = require("../prompts/warrantyPrompt");

module.exports = createAgent(warrantyPrompt);