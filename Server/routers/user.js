const express = require("express");
const User = require("../models/userschema")

const router = express.Router();

router.get("/", async (req, res) =>{
    const user = await User.find()
    res.json({user})
});
router.post("/Login",async (req,res) =>{
    const {email,password} = req.body
    // console.log(email)
    const existingUser = await User.findOne({email,password});
    // console.log(existingUser)
    if(existingUser){
       return res.json(existingUser)
    }else{
        return res.json({msg:" You don't have an account"})
    }
   
});
router.post("/Signup", async (req,res) =>{
    const {firstName,lastName,email,password} = req.body
    const existingUser = await User.findOne({email});
    if(existingUser){
       return res.json({msg:"user exist "})
    }
   const newuser = new User ({
    firstName,
    lastName,
    email,
    password
   })
   try{
    await newuser.save();

   }catch(error){
    return res.json({msg:"check"})
    
   }
   res.json({msg:"user is create"})
})

module.exports = router

