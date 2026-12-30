const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const user = require("../models/User")


const registerUser = async(req,res) => {
    // collect info --> check fields --> user exist or not --> hash pass --> push user in DB
    try {
        //get data from user
        const {name,email,phone,password,role} = req.body

        //Check fields
        if(!name || !email || !password || !phone){
            return res.status(400).json({
                message : "Name, email , password and Phone are required "
            })
        }
        if(password.length < 4){
            return res.status(400).json({
                message : "Password length at least 4"
            })
        }

        //user already exist or not
        const existuser = await user.findOne({email})
        if( existuser ){
            return res.status(400).json({
                message : "Email Already Register"
            })
        }

        //hash password
        const hashedpass = await bcrypt.hash(password, 10)
        
        // create user
        const cuser = await user.create({
            name , email , password : hashedpass , phone , role
        })

        //todo --> wellcome gmail

        return res.status(201).json({
            message : "User successfully register",
            cuser : {
                id : cuser._id,
                name : cuser.name,
                email : cuser.email,
                phone : cuser.phone,
                role : cuser.role
            }
            
        })

    } catch (error) {
        console.log("Registration failed",error)

        return res.status(500).json({
            message : "Server error"
        })
    }
}

const loginuser = async (req,res) => {
    //get data --> check fields --> find email --> compare pass --> generate jwt token  
    try {
        const { email,password } = req.body

        if( !email || !password){
            return res.status(400).json({
                message : "email and passward required"
            })
        }

        //find user
        const existuser = await user.findOne({email})

        if( !existuser){
            return res.status(400).json({
                message : "Invalid email or password"
            })
        }

        //compare pass
        const ispass = await bcrypt.compare( password , existuser.password)
        
        if( !ispass){
            return res.status(400).json({
                message : "Password not correct"
            })
        }

        //jwt token
        const obj = {
            id : existuser._id,
            email : existuser.email,
            role : existuser.role
            
        }
        const token = jwt.sign(obj , process.env.JWT_SECRET , {expiresIn : '1h'})

        return res.status(200).json({
            message : "Login successfully",
            token : token
        })


    } catch (error) {
        return res.status(500).json({
            message : "Server error in login"
        })
    }
}

const gettenant = async (req,res) => {
    const alldata = await user.find().select('-password')

    return res.status(201).json({
        message : "Tenant All data",
        data : alldata
    })
}

module.exports = {registerUser , loginuser , gettenant}