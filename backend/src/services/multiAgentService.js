const supervisor = require("../agents/supervisorAgent");

const agents = require("../agents");

async function ask(question, history = "") {

    // Choose the best agent
    const agentName = await supervisor.chooseAgent(question, history);

    console.log("Selected Agent:", agentName);

    // Get the agent instance
    const agent = agents[agentName] || agents.escalation;

    // Execute the selected agent
    const result = await agent.execute(
        question,
        history
    );

    return {

        agent: agentName,

        answer: result.answer,

        sources: result.sources

    };

}

module.exports = {

    ask

};