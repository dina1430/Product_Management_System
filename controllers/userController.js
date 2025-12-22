const User = require('../models/userModel.js')

 const getAllUser = async(req,res)=>{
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



module.exports = getAllUser