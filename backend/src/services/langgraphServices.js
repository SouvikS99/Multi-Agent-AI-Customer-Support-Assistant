const graph = require("../langgraph/graph");

async function ask(question, history = "") {

    const result = await graph.invoke({

        question,

        history

    });

    return {

        agent: result.agent,

        answer: result.answer,

        sources: result.sources

    };

}

module.exports = {

    ask

};