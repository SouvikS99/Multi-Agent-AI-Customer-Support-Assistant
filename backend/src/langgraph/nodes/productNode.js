const productAgent = require("../../agents/productAgent");

async function productNode(state) {

    const result = await productAgent.execute(
        state.question,
        state.history
    );

    return {
        ...state,
        answer: result.answer,
        sources: result.sources
    };
}

module.exports = productNode;