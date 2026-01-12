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
exports.createProduct = async(req, res) => {
    const product = {
        name: req.body.name,
        price: req.body.price,
        stock: req.body.stock,
        description: req.body.description,
        isActive: req.body.isActive
    }

    const newProduct = await Product.create(product)

    return res.status(201).json({
        status: "Success",
        data: {
            newProduct
        }
    })
}

exports.getProduct = async(req,res)=> {

    const product = await Product.findById(req.params.id)

    return res.status(200).json({
        status: 'Success',
        data: {
            product
        }
    })
}

exports.updateProduct = async(req, res)=> {
    const updateProduct = await Product.findByIdAndUpdate(req.params.id, req.body)

    if(!updateProduct){
        return res.status(404).json({message: 'A Product is not found'})
    }

    return res.status(200).json({
        status: 'Success',
        data: {
            updateProduct
        }
    })
}

exports.deleteProduct = async(req,res)=>{
    const deleteProduct = await Product.findByIdAndDelete(req.params.id)

    if(!deleteProduct){
        return res.status(404).json({message: 'A Product is not found'})
    }

    return res.status(204).json({
        status: 'Success',
        data: null
    })
}