const { getAllUser } = require('../controllers/userController')

const router = require('express').Router()

router.route('/users')
.get(getAllUser)


module.exports = router