const mongoose = require('mongoose')

const productSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product must have a name'],
      trim: true,
      unique: true,
      minlength: [2, 'Product name must be at least 2 characters']
    },

    price: {
      type: Number,
      required: [true, 'Product must have a price'],
      min: [0, 'Price cannot be negative']
    },

    stock: {
      type: Number,
      required: [true, 'Product must have stock quantity'],
      min: [0, 'Stock cannot be negative'],
      default: 0
    },

    description: {
      type: String,
      trim: true,
      maxlength: [200, 'Description cannot exceed 200 characters']
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
)

const Product = mongoose.model('Product', productSchema)

module.exports = Product
