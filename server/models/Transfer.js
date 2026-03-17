const mongoose = require("mongoose");

const TransferSchema = new mongoose.Schema({

  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Account"
  },

  receiver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Account"
  },

  amount: Number,

  status: {
    type: String,
    enum: ["pending", "completed", "failed"],
    default: "pending"
  }

}, { timestamps: true });

module.exports = mongoose.model("Transfer", TransferSchema);