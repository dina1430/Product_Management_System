
const express = require('express')
const app = express()
const userRoutes = require('./routes/userRoutes.js')
const User = require('./models/userModel.js')
const morgan = require('morgan')
app.use(express.json())
app.use(morgan('dev'))

app.use('/api', userRoutes)








module.exports = app