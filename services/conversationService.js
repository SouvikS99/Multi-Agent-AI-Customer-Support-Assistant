import API from "./api";

export async function createConversation() {

    return API.post("/conversation");

}