const express = require('express')
const { getAllProducts, createProduct, getProduct, updateProduct } = require('../controllers/productController')
const { getUser } = require('../controllers/userController')
const router = express.Router()

router.route('/')
.get(getAllProducts)
.post(createProduct)


router.route('/:id')
.get(getProduct)
.patch(updateProduct)

module.exports = router