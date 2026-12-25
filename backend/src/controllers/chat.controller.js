const langgraphService = require("../services/langgraphServices");
const conversationService = require("../services/conversationService");

async function chat(req, res) {
    try {
        const { conversationId, message } = req.body;

        // Validate input
        if (typeof conversationId !== "string" || !conversationId ||
            typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: "conversationId and message are required"
            });
        }

        // Get conversation (only if it belongs to the logged-in user)
        const conversation = await conversationService.getConversation(
            conversationId,
            req.user.id
        );

        if (!conversation) {
            return res.status(404).json({
                success: false,
                message: "Conversation not found"
            });
        }

        // Save user message
        await conversationService.addUserMessage(conversationId, message);

        // Earlier turns only: the new message is passed separately as the question
        const history = conversation.messages
            .map(msg => `${msg.role}: ${msg.content}`)
            .join("\n");

        // Ask Multi Agent Service
        const result = await langgraphService.ask(
            message,
            history
        );

        const reply = result.answer;

        // Save assistant reply
        await conversationService.addAssistantMessage(
            conversationId,
            reply
        );

        return res.status(200).json({

            success: true,

            reply: result.answer,

            agent: result.agent,

            sources: result.sources

        });

    } catch (err) {
        console.error("Chat Controller Error:", err);

        return res.status(500).json({
            success: false,
            message: err.message || "Internal Server Error"
        });
    }
}

module.exports = {
    chat
};