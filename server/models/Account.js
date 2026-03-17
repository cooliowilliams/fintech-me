const mongoose = require("mongoose");

const AccountSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  accountNumber: {
    type: String,
    unique: true
  },

  accountType: {
    type: String,
    enum: ["savings", "current"]
  },

  balance: {
    type: Number,
    default: 0
  },

  currency: {
    type: String,
    default: "NGN"
  },

  status: {
    type: String,
    enum: ["active", "frozen"],
    default: "active"
  }

}, { timestamps: true });

module.exports = mongoose.model("Account", AccountSchema);