const mongo = require("mongoose")

const userSchema = new mongo.Schema(
    {
        name:{ type : String , required : true },
        email:{ type : String , unique : true , required : true},
        password : { type : String , required : true },
        phone: { type : String , required : true},
        role:{ type : String , enum : ["landlord", "tenant", "worker"] , default : "tenant"}
    },
    {
        timestamps : true
    }
)

const user = mongo.model("user" , userSchema)

module.exports = userSchema