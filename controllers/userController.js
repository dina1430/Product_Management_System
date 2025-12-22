const User = require('../models/userModel')

 exports.getAllUser = async(req,res)=>{
  try {
      const users = await User.find()

    res.status(200).json({
        status: 'success',
        result: users.length,
        data:{
        users
        }
    })
  } catch (error) {
    console.log("err",error);
    
  }
}

exports.createUser = async(req,res)=>{
    try {
        const newUser = await User.create(req.body)
        res.status(201).json({
          status: 'Success',
          data: {
            user: newUser
            }
    })
    } catch (error) {
        console.log("error", error);
        
    }
}



