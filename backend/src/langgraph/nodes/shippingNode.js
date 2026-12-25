const shippingAgent = require("../../agents/shippingAgent");

async function shippingNode(state) {

    const result = await shippingAgent.execute(
        state.question,
        state.history
    );

    return {
        ...state,
        answer: result.answer,
        sources: result.sources
    };
}

module.exports = shippingNode;