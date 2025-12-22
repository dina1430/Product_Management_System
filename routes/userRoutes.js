
const express = require('express')
const { getAllUser, createUser, getUser, updateUser, deleteUser } = require('../controllers/userController.js')
const router = express.Router()

router.get('/users',getAllUser)
router.post('/users', createUser)

router.route("/users/:id")
.get(getUser)
.patch(updateUser)
.delete(deleteUser)
module.exports = router