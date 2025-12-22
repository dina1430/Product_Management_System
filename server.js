const mongoose = require('mongoose')
require('dotenv').config()
const app = require('./app')
const connectDB = require('./DB/db')
const PORT =process.env.PORT || 4003

connectDB()


const server = app.listen(PORT, ()=>{
    console.log(`Port is running at ${PORT}`)
})
