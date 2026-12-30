const express = require("express")
const cors = require("cors")
require("dotenv").config()

const connectDB = require("./config/db")
const authRoutes = require("./routes/authRoutes")
const propertyRoutes = require("./routes/propertyRoutes")
const unitRoutes = require("./routes/unitRoutes")

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Database connection
connectDB()

app.use("/api/auth" , authRoutes )
app.use("/api/property", propertyRoutes)
app.use("/api/unit", unitRoutes)

app.get("/" , (req,res) => {
    res.status(201).json({
        message: "samim"
    })
})



app.listen(process.env.PORT || 3000, () => {
    console.log("Backend server is running on port " + process.env.PORT)
})