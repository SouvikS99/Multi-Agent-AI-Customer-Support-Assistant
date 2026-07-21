require("dotenv").config();
const { ChatGroq } = require("@langchain/groq");

const model = new ChatGroq({

    apiKey: process.env.GROQ_API_KEY,

    model: process.env.MODEL,

    temperature: 0.4

});

module.exports = model;