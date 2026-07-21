const faqAgent = require("../../agents/faqAgent");

async function faqNode(state) {

    const result = await faqAgent.execute(
        state.question,
        state.history
    );

    return {
        ...state,
        answer: result.answer,
        sources: result.sources
    };
}

module.exports = faqNode;