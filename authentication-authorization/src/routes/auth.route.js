const express = require("express")
const userModel = require("../models/userModel")

const router = express.Router()
router.post("/register", async (req,res) => {

const {username,password} = req.body
    
const user = await userModel.create({
username,password
})
res.status(201).json({
    message:"user registered Sucessfully",
    user
})
})
router.post("/login",async (req,res)=>{
    const {username,password} = req.body
    const isUserExists = await userModel.findOne({
        username
    //  password: password
    })
    if(!isUserExists){
        return res.status(401).json({
            message:"user accocunt not found (invalid username)"
        })
    }
    res.status(200).json({
    message:"user  corrected"
})
    const isPasswordValid= password == isUserExists.password
    if(!isPasswordValid){
        return res.status(401).json({
            message: "invaild password"
        })
    }

res.status(200).json({
    message:"user password correct"
})
})
module.exports = router