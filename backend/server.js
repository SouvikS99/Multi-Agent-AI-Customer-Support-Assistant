require("dotenv").config();
const app=require("./src/app")
const connectDB = require("./src/database/db");
const {
    connectMongoClient
} = require("./src/config/mongoClient");

async function startServer() {

    await connectDB();

    await connectMongoClient();

    const port = process.env.PORT || 3000;

    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });

}

startServer();


