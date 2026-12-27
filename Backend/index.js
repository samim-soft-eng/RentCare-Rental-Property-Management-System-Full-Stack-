const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
require("dotenv").config()
const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Database connection
connectDB()



app.listen(process.env.PORT || 3000, () => {
    console.log("Backend server is running on port " + process.env.PORT)
})