const { createAgent } = require("./agentFactory");

const escalationPrompt = require("../prompts/escalationPrompt");

module.exports = createAgent(escalationPrompt);