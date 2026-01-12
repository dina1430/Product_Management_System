
const express = require('express')
const app = express()
const userRoutes = require('./routes/userRoutes.js')
const productRoutes = require('./routes/productRoutes.js')
const morgan = require('morgan')

app.use(express.json())
app.use(morgan('dev')) //third party

app.use((req,res,next)=>{ // custom middleware
    console.log(req.headers);
    next()
})

app.use('/api/users', userRoutes)
app.use('/api/products', productRoutes)
  








module.exports = app