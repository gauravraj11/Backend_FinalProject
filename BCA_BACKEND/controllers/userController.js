const userModel = require("../models/userModel");
const validator = require("validator");
const bcrypt = require('bcrypt');
const saltRounds = 10; // Recommended cost factor

//loginUser, registerUser, getUserProfile


const loginUser = async (req,res)=>{

    const {email, password} = req.body;
    console.log(password);
    
try {
        const user = await userModel.find({email});
        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch){
            return res.json({success:false,message: "Invalid credentials"})
        }else{
            return res.json({success:true,message: "valid credentials"})
        }
    
} catch (error) {
    console.log("credential mismatched");
    
}
    
    

}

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


const getUserProfile = async (req,res)=>{

}


module.exports = {loginUser, registerUser, getUserProfile};