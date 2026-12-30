const mongo = require("mongoose")

const mongoSchema = new mongo.Schema(
    {
        propertyid: {type: mongo.Schema.Types.ObjectId, ref: "property", required: true},
        unitnumber: {type: String, required: true},
        monthlyrent: {type: Number, required: true},
        status: {type: String, enum: ["available","occupied","maintenance"], default: "available"}
    },{timestamps: true}
)

const unit = mongo.model("unit", mongoSchema)

module.exports = unit