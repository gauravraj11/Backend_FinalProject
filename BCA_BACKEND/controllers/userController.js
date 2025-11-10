const userModel = require("../models/userModel");
const validator = require("validator");
const bcrypt = require('bcrypt');
const saltRounds = 10; // Recommended cost factor

//loginUser, registerUser, getUserProfile

const registerUser = async (req, res)=>{
   const {username,number,email} = req.body;
   const plainPassword = req.body.password ;

   try {

    //   validating email format & strong password
        if(!validator.isEmail(email)){
            return res.json({success:false,message: "Please enter a valid email"})
        }
    const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);
    const user = new userModel({username,number,email,password:hashedPassword});
    const result = await user.save();
    res.send(result);
    
   } catch (error) {

    console.log(error);
    
    
   }


   

}

const loginUser = async (req,res)=>{

}

const getUserProfile = async (req,res)=>{

}


module.exports = {loginUser, registerUser, getUserProfile};