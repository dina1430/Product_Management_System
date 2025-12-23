const jwt = require('jsonwebtoken')
const User = require('../models/userModel')

exports.signup = async (req,res)=>{
       const newUser = await  User.create({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
        passwordConfirm: req.body.passwordConfirm,
        phone: req.body.phone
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