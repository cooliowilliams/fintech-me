const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("../models/User");
const Account = require("../models/Account");

require("dotenv").config();
const connectDB = require("../config/db");

// Helper to generate random account numbers
function generateAccountNumber() {
  return Math.floor(1000000000 + Math.random() * 9000000000).toString();
}

// Create a test user and account
async function createTestAccount(fullName, email, password) {
  try {
    await connectDB();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log(`User with email ${email} already exists`);
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      fullName,
      email,
      phone: "08000000000",
      password: hashedPassword,
    });

    await user.save();

    const account = new Account({
      userId: user._id,
      accountNumber: generateAccountNumber(),
      accountType: "savings",
      balance: 100000, // Give some initial balance for testing
    });

    await account.save();

    console.log("Test account created:", {
      email,
      accountNumber: account.accountNumber,
      password,
      balance: account.balance,
    });

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

// Usage Example: node utils/createTestAccounts.js
createTestAccount("Test Receiver", "receiver@test.com", "123456");