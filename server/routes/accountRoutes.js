const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const { getTransactions } = require("../controllers/accountController");

const { getBalance } = require("../controllers/accountController");

router.get("/balance", auth, getBalance);
router.get("/transactions", auth, getTransactions);

module.exports = router;