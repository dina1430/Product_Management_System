
const express = require('express')
const { getAllUser, createUser, getUser, updateUser, deleteUser } = require('../controllers/userController.js')
const { signup, login } = require('../controllers/authController.js')
const { protect } = require('../middleware/protect.js')
const { restrictTo } = require('../middleware/athourize.js')
const router = express.Router()

router.post('/signup', signup)
router.post('/login', login)


router.get('/',protect, restrictTo('admin'), getAllUser) // api/use
router.post('/', createUser)

router.route("/:id")
.get(getUser)
.patch(updateUser)
.delete( deleteUser)
module.exports = router