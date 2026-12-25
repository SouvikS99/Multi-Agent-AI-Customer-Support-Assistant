const Conversation = require("../models/Conversation");

async function createConversation(userId) {

    const conversation = await Conversation.create({

        user: userId,

        messages: []

    });

    return conversation;

}

async function getConversation(conversationId,userId){

    return await Conversation.findOne({ _id: conversationId, user: userId });

}

async function addUserMessage(conversationId,message){

    return await Conversation.findByIdAndUpdate(

        conversationId,

        {

            $push:{

                messages:{

                    role:"user",

                    content:message

                }

            }

        },

        {new:true}

    );

}

async function addAssistantMessage(conversationId,message){

    return await Conversation.findByIdAndUpdate(

        conversationId,

        {

            $push:{

                messages:{

                    role:"assistant",

                    content:message

                }

            }

        },

        {new:true}

    );

}

module.exports={

createConversation,

getConversation,

addUserMessage,

addAssistantMessage

};