const Account = require("../models/Account");
const Transaction = require("../models/Transaction");

exports.getBalance = async (req, res) => {

  try{

    const account = await Account.findOne({ userId: req.user.id });

    res.json({
      accountNumber: account.accountNumber,
      balance: account.balance
    });

  }catch(error){

    res.status(500).json({ error: error.message });

  }

};



exports.getTransactions = async (req, res) => {
  try {

    const account = await Account.findOne({ userId: req.user.id });

    if (!account) {
      return res.status(404).json({ message: "Account not found" });
    }

    const transactions = await Transaction.find({
      $or: [
        { senderAccount: account._id },
        { receiverAccount: account._id }
      ]
    })
      .populate("senderAccount")
      .populate("receiverAccount")
      .sort({ createdAt: -1 });

    // 🔥 Add ownership info for frontend
    const formatted = transactions.map(tx => ({
      ...tx.toObject(),
      myAccountId: account._id
    }));

    res.json(formatted);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
};

