const Property = require("../models/propertyModel")

//add property

const addproperty = async(req,res) =>{
    try{
        const {name, address, description} = req.body

        if(!name || !address){
            return res.status(400).json({
                message : "Name and address are required"
            })
        }

        const property = await Property.create({
            landlordid : req.user._id,
            name,
            address,
            description
        })

        return res.status(201).json({
            message : "Property added Successfully",
            data : property
        })
    }catch(error){
        return res.status(401).json({
            message : "Server error",
            error : error
        })
    }
}
//get property
const getproperty = async(req,res) => {
    try {
        const getlands = await Property.find({landlordid: req.user._id})

        return res.status(201).json({
            message : "All Properties Are -->",
            data: getlands
        })
        
    } catch (error) {
        return res.status(401).json({
            message : "Server Error",
            erroe : error
        })
    }
}
//update property
const updateProperty = async (req,res) => {
    try {
        const {name, address, description} = req.body

        if(!name || !address){
            return res.status(400).json({
                message: "Name and address are required"
            })
        }

        const property = await Property.findOneAndUpdate(
            {
                _id : req.params.id,
                landlordid : req.user._id
            },{
                name, address, description
            },{new: true}
        )
        if(!property){
            return res.status(404).json({
                message: "Property not found"
            })
        }
        return res.status(200).json({
            message: "Property updated successfully",
            data: property
        })

    } catch (error) {
        return res.status(500).json({
            message : "Server Error",
            erroe : error
        })
    }
}
//delete property
const deleteProperty = async(req,res)=> {
    try {
        const property = await Property.findOneAndDelete(
        {_id: req.params.id, landlordid: req.user._id})

        if (!property) {
            return res.status(404).json({
                message: "Property not found"
            })
        }
        return res.status(200).json({
            message: "Property deleted successfully"
        })
    } catch (error) {
         return res.status(500).json({
            message: "Server error",
            error: error.message
        })
    }
}
module.exports = {addproperty, getproperty, updateProperty, deleteProperty}