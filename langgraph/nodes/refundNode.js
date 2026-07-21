const refundAgent = require("../../agents/refundAgent");

async function refundNode(state) {

    const result = await refundAgent.execute(

        state.question,

        state.history

    );

    return {

        ...state,

        answer: result.answer,

        sources: result.sources

    };

}

module.exports = refundNode;