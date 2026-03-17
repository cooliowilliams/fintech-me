const mongoose = require("mongoose");

const TransactionSchema = new mongoose.Schema({

  senderAccount: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Account"
  },

  receiverAccount: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Account"
  },

  amount: {
    type: Number,
    required: true
  },

  transactionType: {
    type: String,
    enum: ["deposit", "withdrawal", "transfer"]
  },

  status: {
    type: String,
    enum: ["pending", "completed", "failed"],
    default: "pending"
  },

  reference: {
    type: String
  }

}, { timestamps: true });

module.exports = mongoose.model("Transaction", TransactionSchema);