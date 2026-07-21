const express = require("express");

const router = express.Router();

const {
    createConversation
} = require("../controllers/conversation.controller");

const authMiddleware = require("../middleware/auth.middleware");

router.post(
    "/",
    authMiddleware,
    createConversation
);

module.exports = router;