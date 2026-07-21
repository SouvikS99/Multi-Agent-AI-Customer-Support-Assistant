import { useContext } from "react";

import { ChatContext } from "../context/ChatContext";

export default function useConversation() {

    return useContext(ChatContext);

}