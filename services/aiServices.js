const chatChain = require("../chains/chatChain");

async function generateResponse(messages,newMessage){

    const history = messages.map((msg)=>({

        role:msg.role,

        content:msg.content

    }));

    history.push({

        role:"user",

        content:newMessage

    });

    const response = await chatChain.invoke({

        history,

        question:newMessage

    });

    return response;

}

module.exports={

generateResponse

};