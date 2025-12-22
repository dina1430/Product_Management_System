
const express = require('express')
const { getAllUser, createUser, getUser } = require('../controllers/userController.js')
const router = express.Router()

router.get('/users',getAllUser)
router.post('/users', createUser)

router.route("/users/:id")
.get(getUser)


module.exports = router