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

router.post("/new",authMiddleware,async(req,res)=>{

const conversation=await conversationService.createConversation(req.user.id);

res.json({

success:true,

conversation

});

});

module.exports=router;