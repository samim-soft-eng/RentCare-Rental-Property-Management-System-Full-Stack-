const experss = require("express")
const { addunits, getunits } = require("../controllers/unitController")
const { landlord } = require("../middleware/landlordMiddleware")
const {protected} = require("../middleware/authMiddleware")

const route = experss.Router()

route.post("/add/:id", protected, landlord, addunits)
route.get("/all/:id", protected, landlord, getunits)

module.exports = route

