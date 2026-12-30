const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
const mongoose=require("mongoose")

async function connectToDB(){
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to database")
    } catch (err) {
        console.error("Database connection failed:", err.message)
    }
}

module.exports=connectToDB  