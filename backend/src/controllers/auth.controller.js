const user=require('../models/user.model')
const jwt=require('jsonwebtoken')
const bcrypt=require('bcrypt')

const isText=(value)=>typeof value==='string'&&value.trim()!==''

const registerUser=async(req,res)=>{
    const{name,email,password}=req.body||{}
    if(!isText(email)||!isText(password)){
        return res.status(400).json({
            message:'Email and password are required'
        })
    }
    const hashedPassword=await bcrypt.hash(password,10)
    let newuser
    try{
        newuser=await user.create({name,email,password:hashedPassword})
    }
    catch(err){
        // 11000 = MongoDB duplicate key (email is unique)
        if(err.code===11000){
            return res.status(409).json({
                message:'Email is already registered'
            })
        }
        throw err
    }
    const token=jwt.sign({id:newuser._id},process.env.JWT_SECRET)
    res.status(201).json({
        message:'User registered successfully',
        token
    })
}

const loginUser=async(req,res)=>{
    const{email,password}=req.body||{}
    if(!isText(email)||!isText(password)){
        return res.status(400).json({
            message:'Email and password are required'
        })
    }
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