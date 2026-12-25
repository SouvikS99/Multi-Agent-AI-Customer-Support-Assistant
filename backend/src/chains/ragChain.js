const model = require("../config/groq");

const prompt = require("../prompts/ragPrompt");

async function generate(context, history, question) {

    const formatted = await prompt.format({

        context,

        history,

        question

    });

    const response = await model.invoke(formatted);

    return response.content;

}

module.exports = {

generate

};