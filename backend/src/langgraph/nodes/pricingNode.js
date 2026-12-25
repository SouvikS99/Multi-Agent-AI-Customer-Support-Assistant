const pricingAgent = require("../../agents/pricingAgent");

async function pricingNode(state) {

    const result = await pricingAgent.execute(
        state.question,
        state.history
    );

    return {
        ...state,
        answer: result.answer,
        sources: result.sources
    };
}

module.exports = pricingNode;