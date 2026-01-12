const jwt = require('jsonwebtoken')
const {promisify} = require('util')
const User = require('../models/userModel')
exports.protect = async (req,res,next)=>{
  try {
      let token
    //get the token
    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
         token = req.headers.authorization.split(' ')[1]
    }
    console.log(token);
    if(!token){
        return res.status(401).json({
            message: 'You are not logged in Please log in to get access'
        })
    }

    //verify the token and create test jwt 
    const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET)
    log(decoded )

    const freshUser = await User.findById(decoded.id)
    if(!freshUser){
        return res.status(401).json({
            message: "The User belonging to this token does no longer exist"
        })
    }

    //check if the user has changed after the token
    if(freshUser.changedPasswordAfter(decoded.iat)){
        return res.status(401).json({
            message: "User recently change his password please log in again"
        })
    }

    req.user = freshUser
    next()
  } catch (error) {
    console.log(error);
    
    res.status(500).json({
        message: "Something went wrong"
    })
  }

}