const mongoose = require('mongoose')

const paymentSchema = mongoose.Schema(
  {
    sale: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Sale',
      required: [true, 'Payment must belong to a sale']
    },

    amount: {
      type: Number,
      required: [true, 'Payment amount is required'],
      min: [0.01, 'Payment amount must be greater than zero']
    },

    paymentDate: {
      type: Date,
      default: Date.now
    },

    method: {
      type: String,
      enum: ['cash', 'mobile', 'bank'],
      default: 'cash'
    },

    receivedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Payment must be received by an admin']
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

module.exports = mongoose.model('Payment', paymentSchema)
