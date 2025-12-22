const User = require('../models/userModel')

export const getAllUser = async(req,res)=>{
    const users = await User.find()

    res.status(200).json({
        status: 'success',
        result: users.length,
        data:{
        users
        }
    })
}