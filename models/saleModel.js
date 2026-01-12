const mongoose = require('mongoose')

const saleSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Sale must belong to a customer']
    },

    totalAmount: {
      type: Number,
      required: [true, 'Sale must have total amount'],
      min: [0, 'Total amount cannot be negative'],
      default: 0
    },

    paidAmount: {
      type: Number,
      required: [true, 'Paid amount is required'],
      min: [0, 'Paid amount cannot be negative'],
      default: 0
    },

    paymentStatus: {
      type: String,
      enum: ['paid', 'partial', 'unpaid'],
      default: 'unpaid'
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Sale must be created by an admin']
    },

    saleDate: {
      type: Date,
      default: Date.now
    },

    note: {
      type: String,
      trim: true,
      maxlength: [200, 'Note cannot exceed 200 characters']
    }
  },
  {
    timestamps: true
  }
)

module.exports = mongoose.model('Sale', saleSchema)
