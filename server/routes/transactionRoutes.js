const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const { transferMoney } = require("../controllers/transferController");

const { getTransactions } = require("../controllers/accountController");

router.post("/transfer", auth, transferMoney);
router.get("/transactions", auth, getTransactions);

module.exports = router;