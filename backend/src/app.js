const express =require('express')
const authRoutes=require('./routes/auth.routes')
const chatRoutes=require('./routes/chat.routes')
const conversationRoutes = require("./routes/conversation.routes");
const app = express()
const cors=require('cors')

app.use(express.json()) 
app.use(cors())
app.use('/api/auth',authRoutes)
app.use("/api/conversation", conversationRoutes);
app.use('/api/chat',chatRoutes)

module.exports=app