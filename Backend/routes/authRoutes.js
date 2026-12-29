const express = require("express")
const { registerUser, loginuser } = require("../controllers/authController")


const router = express.Router()

// Register user
router.post("/register" , registerUser)
router.post("/login" , loginuser)


module.exports = router