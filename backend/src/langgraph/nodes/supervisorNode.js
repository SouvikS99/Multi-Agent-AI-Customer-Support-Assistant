const supervisor = require("../../agents/supervisorAgent");

async function supervisorNode(state) {

    const agent = await supervisor.chooseAgent(
        state.question,
        state.history
    );

    return {

        ...state,

        agent

    };

}

module.exports = supervisorNode;