import { useEffect, useRef } from "react";

import useConversation from "../hooks/useConversation";

import { sendMessage } from "../services/chatService";

import Message from "./Message";
import InputBox from "./InputBox";
import TypingIndicator from "./TypingIndicator";

function ChatBox({ conversationId }) {

    const {
        messages,
        addMessage,
        loading,
        setLoading
    } = useConversation();

    const bottomRef = useRef(null);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [messages, loading]);

    async function handleSend(message) {

        if (!message.trim()) return;

        // User Message
        addMessage({
            role: "user",
            content: message,
            timestamp: new Date()
        });

        setLoading(true);

        try {

            const res = await sendMessage(
                conversationId,
                message
            );

            // AI Message
            addMessage({

            role: "assistant",

            content: res.data.reply,

            agent: res.data.agent,

            sources: res.data.sources,

            timestamp: new Date()

        });

        }

        catch (err) {

            console.error(err);

            addMessage({

                role: "assistant",

                content:
                    err.response?.data?.message ||
                    "Sorry, something went wrong. Please try again.",

                timestamp: new Date()

            });

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div className="flex flex-col flex-1 p-5">

            <div className="flex-1 overflow-y-auto space-y-5 mb-4">

                {

                    messages.map((msg, index) => (

                        <Message

                            key={index}

                            role={msg.role}

                            content={msg.content}

                            timestamp={msg.timestamp}

                            sources={msg.sources}

                        />

                    ))

                }

                {

                    loading &&

                    <TypingIndicator />

                }

                <div ref={bottomRef}></div>

            </div>

            <InputBox

                onSend={handleSend}

                disabled={loading}

            />

        </div>

    );

}

export default ChatBox;