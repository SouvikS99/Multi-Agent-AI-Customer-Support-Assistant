const { createAgent } = require("./agentFactory");

const shippingPrompt = require("../prompts/shippingPrompt");

module.exports = createAgent(shippingPrompt);