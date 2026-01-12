const mongoose = require('mongoose')
const validator = require('validator')
const bcrypt = require('bcryptjs')
const userSchema = mongoose.Schema({
    name: {
        type: String,    /// route /api/users ->middleware -> controller(function) getAllUser -> models -> view(react , ejs) mvc 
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
    },
    passwordChangeAt: Date

})
//routes /api/users -> controller -> model

//middleware
userSchema.pre('save', async function(){
    if(!this.isModified('password')) return;

    this.password = await bcrypt.hash(this.password, 12)

    this.passwordConfirm = undefined
  
})

//instance method that can work everywhere in the code
userSchema.methods.correctPassword = async function(candidatePasword, userPassword){
    return await bcrypt.compare(candidatePasword, userPassword)
}

//instance for checking if the password is changed
userSchema.methods.changedPasswordAfter = function(JWTTimestamp){

    if(this.passwordChangeAt){
        const changedTimestamp = parseInt( this.passwordChangeAt.getTime() / 1000, 10)

        console.log(changedTimestamp, JWTTimestamp);
        return JWTTimestamp < changedTimestamp // 100 < 200
    }

    return false
}

//quey helpers

const User = mongoose.model('User', userSchema)
module.exports = User 