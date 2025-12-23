
const express = require('express')
const { getAllUser, createUser, getUser, updateUser, deleteUser } = require('../controllers/userController.js')
const { signup, login } = require('../controllers/authController.js')
const router = express.Router()

router.post('/signup', signup)
router.post('/login', login)


router.get('/',getAllUser)
router.post('/', createUser)

router.route("/users/:id")
.get(getUser)
.patch(updateUser)
.delete(deleteUser)
module.exports = router