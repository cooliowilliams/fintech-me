const mongoose = require("mongoose");

const LedgerEntrySchema = new mongoose.Schema({

  account: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Account"
  },

  transaction: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Transaction"
  },

  type: {
    type: String,
    enum: ["debit", "credit"]
  },

  amount: {
    type: Number,
    required: true
  },

  balanceAfter: {
    type: Number
  }

}, { timestamps: true });

module.exports = mongoose.model("LedgerEntry", LedgerEntrySchema);