import { createContext, useState } from "react";

export const ChatContext = createContext();

export default function ChatProvider({ children }) {

    const [conversationId, setConversationId] = useState(null);

    const [messages, setMessages] = useState([]);

    const [loading, setLoading] = useState(false);

    const addMessage = (message) => {

        setMessages(prev => [...prev, message]);

    };

    const clearChat = () => {

        setMessages([]);

    };

    return (

        <ChatContext.Provider

            value={{

                conversationId,
                setConversationId,

                messages,
                setMessages,

                addMessage,

                clearChat,

                loading,
                setLoading

            }}

        >

            {children}

        </ChatContext.Provider>

    );

}