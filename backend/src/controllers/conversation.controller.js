const Conversation = require("../models/Conversation");

async function createConversation(req, res) {
    try {

        const userId = req.user.id;   // comes from JWT middleware

        const conversation = await Conversation.create({
            user: userId,
            title: "New Conversation",
            messages: []
        });

        res.status(201).json({
            success: true,
            conversation
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
}

module.exports = {
    createConversation
};