const property = require("../models/propertyModel")
const unit = require("../models/unitModels")

const addunits = async(req,res)=>{
    // collect data-->field check-->match propertyid to landlordid-->store in db
    try {
        const {unitnumber,monthlyrent, status} = req.body

        if(!unitnumber || !monthlyrent){
            return res.status(400).json({
                message: "Unit number or rent is required"
            })
        }

        const fatchpropertyid = req.params.id
        const findproperty =await property.findOne({_id: fatchpropertyid, landlordid: req.user._id}) 

        if(!findproperty){
            return res.status(404).json({
                message : "property not found"
            })
        }
        const Unit = await unit.create({propertyid: fatchpropertyid, unitnumber, monthlyrent, status})

        return res.status(201).json({
            message: "Unit added successfully",
            data: Unit
        })


    } catch (error) {
        return res.status(500).json({
            message: "server error",
            error: error
        })
    }
}

const getunits = async(req,res)=>{
    try {
        const propertyid = req.params.id
        //check property is his or not
        const checkowner = await property.findOne({_id: propertyid, landlordid: req.user._id})

        if(!checkowner){
            return res.status(400).json({
                message: "property not found"
            })
        }
        //this property units are
        const getunit = await unit.find({propertyid: propertyid})

        if(!getunit){
            return res.status(404).json({
                message: "unit not found"
            }) 
        }

        return res.status(200).json({
            message: "All units fetched successfully",
            data: getunit
        })

    } catch (error) {
        return res.status(500).json({
            message: "server error",
            error: error
        })
    }
}

module.exports = {addunits,getunits}