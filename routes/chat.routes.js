const express=require("express");

const router=express.Router();

const conversationService=require("../services/conversationService");

const chatController=require("../controllers/chat.controller");

const authMiddleware = require("../middleware/auth.middleware");

router.post(
    "/",
    authMiddleware,
    chatController.chat
);

router.post("/new",async(req,res)=>{

const{

userId

}=req.body;

const conversation=await conversationService.createConversation(userId);

res.json({

success:true,

conversation

});

});

module.exports=router;