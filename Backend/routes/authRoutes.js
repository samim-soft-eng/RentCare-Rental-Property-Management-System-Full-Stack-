const express = require("express")
const router = express.Router()
const { registerUser, loginuser, gettenant } = require("../controllers/authController")
const {protected} = require("../middleware/authMiddleware")
const {landlord} = require("../middleware/landlordMiddleware")

// Register user
router.post("/register" , registerUser)
router.post("/login" , loginuser)
router.get("/gettenants" , protected , landlord , gettenant)



module.exports = router