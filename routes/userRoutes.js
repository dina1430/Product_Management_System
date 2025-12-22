
const express = require('express')
const { getAllUser, createUser, getUser, updateUser } = require('../controllers/userController.js')
const router = express.Router()

router.get('/users',getAllUser)
router.post('/users', createUser)

router.route("/users/:id")
.get(getUser)
.patch(updateUser)

module.exports = router