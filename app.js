
const express = require('express')
const app = express()
const User = require('./models/userModel.js')
const userRoutes = require('./models/userModel.js')


app.use("/api", userRoutes)
app.get("/users", async(req,res)=>{
    const users = await User.find()

    res.status(200).json({
        status: 'success',
        result: users.length,
        data:{
        users
        }
    })
}
)








module.exports = app