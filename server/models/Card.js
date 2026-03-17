const mongoose = require("mongoose");

const CardSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  cardNumber: {
    type: String
  },

  expiryDate: {
    type: String
  },

  cvv: {
    type: String
  },

  status: {
    type: String,
    enum: ["active", "frozen"],
    default: "active"
  }

}, { timestamps: true });

module.exports = mongoose.model("Card", CardSchema);