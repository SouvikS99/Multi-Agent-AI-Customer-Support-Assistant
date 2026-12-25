const { createAgent } = require("./agentFactory");

const pricingPrompt = require("../prompts/pricingPrompt");

module.exports = createAgent(pricingPrompt);