const mongoose = require("mongoose");

const Account = require("../models/Account");
const Transaction = require("../models/Transaction");
const LedgerEntry = require("../models/LedgerEntry");

exports.transferMoney = async (req, res) => {

  const session = await mongoose.startSession();
  session.startTransaction();

  try {

    const { receiverAccountNumber, amount } = req.body;

    const senderAccount = await Account.findOne({ userId: req.user.id }).session(session);

    const receiverAccount = await Account.findOne({
      accountNumber: receiverAccountNumber
    }).session(session);

    if (!receiverAccount) {
      throw new Error("Receiver account not found");
    }

    if (senderAccount.balance < amount) {
      throw new Error("Insufficient balance");
    }

    const transaction = new Transaction({
      senderAccount: senderAccount._id,
      receiverAccount: receiverAccount._id,
      amount,
      transactionType: "transfer",
      status: "completed"
    });

    await transaction.save({ session });

    senderAccount.balance -= amount;
    receiverAccount.balance += amount;

    await senderAccount.save({ session });
    await receiverAccount.save({ session });

    const senderLedger = new LedgerEntry({
      account: senderAccount._id,
      transaction: transaction._id,
      type: "debit",
      amount,
      balanceAfter: senderAccount.balance
    });

    const receiverLedger = new LedgerEntry({
      account: receiverAccount._id,
      transaction: transaction._id,
      type: "credit",
      amount,
      balanceAfter: receiverAccount.balance
    });

    await senderLedger.save({ session });
    await receiverLedger.save({ session });

    await session.commitTransaction();
    session.endSession();

    res.json({
      message: "Transfer successful"
    });

  } catch (error) {

    await session.abortTransaction();
    session.endSession();

    res.status(400).json({
      error: error.message
    });

  }
};