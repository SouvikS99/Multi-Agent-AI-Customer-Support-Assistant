const escalationAgent = require("../../agents/escalationAgent");

async function escalationNode(state) {

    const result = await escalationAgent.execute(
        state.question,
        state.history
    );

    return {
        ...state,
        answer: result.answer,
        sources: result.sources
    };
}

module.exports = escalationNode;