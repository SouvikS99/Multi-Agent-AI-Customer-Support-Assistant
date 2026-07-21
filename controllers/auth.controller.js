const user=require('../models/user.model')
const jwt=require('jsonwebtoken')
const bcrypt=require('bcrypt')
const registerUser=async(req,res)=>{
    const{name,email,password}=req.body
    const hashedPassword=await bcrypt.hash(password,10)
    const newuser=await user.create({name,email,password:hashedPassword})
    const token=jwt.sign({id:newuser._id},process.env.JWT_SECRET)
    res.status(201).json({
        message:'User registered successfully',
        token
    })
}

const loginUser=async(req,res)=>{
    const{email,password}=req.body
    const newuser=await user.findOne({
        email
    })
    if(!newuser){
        return res.status(404).json({
            message:'User not found'
        })
    }
    const isPassValid=await bcrypt.compare(password,newuser.password)
    if(!isPassValid){
        return res.status(401).json({
            message:'Invalid password'
        })
    }
    const token=jwt.sign({id:newuser._id},process.env.JWT_SECRET)
    res.status(200).json({
        message:'User logged in successfully',
        token
    })
}
module.exports={registerUser,loginUser}