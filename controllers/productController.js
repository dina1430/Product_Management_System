const Product = require('../models/productModel')

exports.getAllProducts = async(req,res)=>{
    const products = Product.find()

    return res.status(200).json({
        products
    })
}