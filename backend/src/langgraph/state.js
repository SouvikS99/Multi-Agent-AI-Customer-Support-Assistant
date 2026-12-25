const Annotation = require("@langchain/langgraph").Annotation;

const GraphState = Annotation.Root({

    question: Annotation(),

    history: Annotation(),

    agent: Annotation(),

    answer: Annotation(),

    sources: Annotation()

});

module.exports = GraphState;