const jwt = require('jsonwebtoken')
const User = require('../models/userModel')

exports.signup = async (req,res)=>{
       const newUser = await  User.create({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
        passwordConfirm: req.body.passwordConfirm,
        phone: req.body.phone,
        passwordChangeAt: req.body.passwordChangeAt
    })

    const token = jwt.sign({id:newUser._id}, process.env.JWT_SECRET, {
        expiresIn: process.env.jWT_EXPIRES_IN
    })

    res.status(201).json({
        status: 'Success',
        token,
        data: {
            newUser
        }
    })
}

exports.login = async (req,res)=>{
    const {email, password} = req.body
    
    //checks if the email and password are provided
    if(!email || !password){
        return res.status(400).json({
            message: 'please provide email and password'
        })
    }

    const user = await User.findOne({email}).select('+password')

    const correct = await user.correctPassword(password, user.password)
   
    if(!user || !correct){
        return res.status(401).json({
            message: "Incorrect email or password"
        })
    }

    token = jwt.sign({id:user._id}, process.env.JWT_SECRET,{
        expiresIn: process.env.jWT_EXPIRES_IN
    })

    res.status(200).json({
        status: 'Success',
        token
    })
}