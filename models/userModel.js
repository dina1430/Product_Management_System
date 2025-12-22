const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please tell your name']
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
        required: [true, 'Please confirm a password']
    }

})

const User = mongoose.model('User', userSchema)
module.exports = User