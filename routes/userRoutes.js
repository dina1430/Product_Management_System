
const express = require('express')
const { getAllUser, createUser } = require('../controllers/userController.js')
const router = express.Router()

router.get('/users',getAllUser)
router.post('/users', createUser)
router.post('/hi', (req,res)=>{
    res.send("hi")
})


module.exports = router