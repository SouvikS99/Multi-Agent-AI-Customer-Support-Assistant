const mongoose = require("mongoose");

const knowledgeSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
    },

    source: {
      type: String,
      required: true,
    },

    page: {
      type: Number,
      default: 1,
    },

    embedding: {
      type: [Number],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Knowledge", knowledgeSchema);