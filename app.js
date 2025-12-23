
const express = require('express')
const app = express()
const userRoutes = require('./routes/userRoutes.js')
const morgan = require('morgan')
app.use(express.json())
app.use(morgan('dev'))

app.use((req,res,next)=>{
    console.log(req.headers);
    next()
})

app.use('/api/users', userRoutes)








module.exports = app