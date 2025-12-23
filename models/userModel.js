const mongoose = require('mongoose')
const validator = require('validator')
const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please tell your name']
    },
    email: {
        type: String,
        required: [true, 'Please provide your email'],
        unique: true,
        lowercase: true,
        validate: [validator.isEmail, 'Please provide a valid email']
    },
    phone: {
        type: String,
        required: [true, 'Please tell your number'],
        unique: true
    },
    role: {
        type: String,
        enum: ['customer', 'Super-admin', 'Admin'],
        default: 'customer'
    },
    password:{
        type: String,
        required: [true, 'Please provide a password'],
        minlength: 8,
        select: false
    },
    passwordConfirm: {
        type: String,
        required: [true, 'Please confirm a password'],
        validate: {
            validator: function (el){
                return el === this.password
            },
            message: 'Passwords are not same'
        }
    }

})
//routes /api/users -> controller -> model

const User = mongoose.model('User', userSchema)
module.exports = User