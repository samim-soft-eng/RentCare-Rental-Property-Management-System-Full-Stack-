const express = require("express")
const {landlord} = require("../middleware/landlordMiddleware")
const {protected} = require("../middleware/authMiddleware")
const {addproperty, getproperty, updateProperty, deleteProperty} = require("../controllers/propertyController")
const route = express.Router()

//add property
route.post("/add", protected, landlord, addproperty)
route.get("/all", protected, landlord, getproperty)
route.put("/:id", protected, landlord, updateProperty)
route.delete("/:id", protected, landlord, deleteProperty)

module.exports = route