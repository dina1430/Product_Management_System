require('dotenv').config()
const express = require('express')
const app = express()
const PORT = 4003 || process.env.PORT



app.listen(PORT, ()=>{
    console.log(`Port is running at ${PORT}`)
})