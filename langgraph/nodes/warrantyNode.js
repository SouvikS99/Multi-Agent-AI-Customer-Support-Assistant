const warrantyAgent = require("../../agents/warrantyAgent");

async function warrantyNode(state) {

    const result = await warrantyAgent.execute(
        state.question,
        state.history
    );

    return {
        ...state,
        answer: result.answer,
        sources: result.sources
    };
}

module.exports = warrantyNode;