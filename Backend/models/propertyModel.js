const mongo = require("mongoose")

const propertySchema = new mongo.Schema({
    landlordid : {type : mongo.Schema.Types.ObjectId, ref: "user", require: true},
    name : {type: String, require: true},
    address: {type: String, require: true},
    description: {type: String}

},{timestamps: true})

const property = mongo.model("property", propertySchema)

module.exports = property