const mongo = require("mongoose")
require("dotenv").config()

const connectDB = async () => {
    try {
        await mongo.connect(process.env.MONGO_URL).then(() => {
            console.log("MongoDB connected successfully")
        })
    } catch (error) {
        console.log("MongoDB connection failed!!!!",error)
    }
}

module.exports = connectDB