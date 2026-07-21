require("dotenv").config();
const app=require("./src/app")
const connectDB = require("./src/database/db");
const {
    connectMongoClient
} = require("./src/config/mongoClient");

async function startServer() {

    await connectDB();

    await connectMongoClient();

    app.listen(3000,()=>{
    console.log('Server is running on port 3000')
})

}

startServer();


