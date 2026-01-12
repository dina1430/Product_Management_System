const Product = require('../models/productModel')

exports.getAllProducts = async(req,res)=>{
    const products = await Product.find()

    return res.status(200).json({
        status: 'Success',
        result: products.lemgth,
        data: {
            products
        }
    })
}