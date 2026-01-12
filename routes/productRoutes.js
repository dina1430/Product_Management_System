const express = require('express')
const { getAllProducts, createProduct, getProduct } = require('../controllers/productController')
const { getUser } = require('../controllers/userController')
const router = express.Router()

router.route('/')
.get(getAllProducts)
.post(createProduct)


router.route('/:id')
.get(getProduct)


module.exports = router