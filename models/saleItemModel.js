const mongoose = require('mongoose')

const saleItemSchema = mongoose.Schema(
  {
    sale: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Sale',
      required: [true, 'SaleItem must belong to a sale']
    },

    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: [true, 'SaleItem must have a product']
    },

    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [1, 'Quantity must be at least 1']
    },

    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative']
    },

    total: {
      type: Number,
      min: [0, 'Total cannot be negative']
    }
  },
  {
    timestamps: true
  }
)

// auto-calc total
saleItemSchema.pre('save', function (next) {
  this.total = this.quantity * this.price
  next()
})

// prevent duplicate product per sale
saleItemSchema.index({ sale: 1, product: 1 }, { unique: true })

module.exports = mongoose.model('SaleItem', saleItemSchema)
