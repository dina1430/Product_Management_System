const User = require('../models/userModel')

exports.signup = async (req,res)=>{
       const newUser = await  User.create({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
        passwordConfirm: req.body.passwordConfirm,
        phone: req.body.phone
    })

    res.status(201).json({
        status: 'Success',
        data: {
            newUser
        }
    })
}