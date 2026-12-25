import API from "./api";

export async function sendMessage(
    conversationId,
    message
) {

    return API.post(

        "/chat",

        {

            conversationId,

            message

        }

    );

}