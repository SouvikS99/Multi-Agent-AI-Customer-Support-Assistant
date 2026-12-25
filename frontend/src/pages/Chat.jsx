import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import ChatBox from "../components/ChatBox";

import { createConversation } from "../services/conversationService";
import useConversation from "../hooks/useConversation";

function Chat() {

    const [loading, setLoading] = useState(true);

    const {
        clearChat,
        setConversationId,
        conversationId
    } = useConversation();

    useEffect(() => {

        async function initializeConversation() {

            try {

                // Clear previous user's messages
                clearChat();

                // Create a new conversation
                const res = await createConversation();

                const id = res.data.conversation._id;

                // Save conversation id in Context
                setConversationId(id);

            } catch (err) {

                console.error("Failed to create conversation", err);

            } finally {

                setLoading(false);

            }

        }

        initializeConversation();

    }, []);

    if (loading) {

        return (
            <div className="h-screen flex items-center justify-center text-xl">
                Creating Conversation...
            </div>
        );

    }

    return (

        <div className="h-screen flex flex-col bg-gray-100">

            <Navbar />

            <ChatBox
                conversationId={conversationId}
            />

        </div>

    );

}

export default Chat;