const express = require("express");
const { getAccounts } = require("../controllers/account");
const { getCategories } = require("../controllers/category");
const { getTransaction } = require("../controllers/transaction");
const authenticated = require("../middlewares/authenticated");
const mapAccount = require("../helpers/mapAccount");
const mapCategory = require("../helpers/mapCategory");
const mapTransaction = require("../helpers/mapTransaction");
const { sendError, sendOk } = require("../helpers/http");

const router = express.Router({ mergeParams: true });

router.get("/", authenticated, async (req, res) => {
  try {
    const transactionId = req.query.transactionId || null;

    const [accounts, categories, transaction] = await Promise.all([
      getAccounts(req.user.id),
      getCategories(req.user.id),
      transactionId
        ? getTransaction(req.user.id, transactionId)
        : Promise.resolve(null),
    ]);

    sendOk(res, {
      accounts: accounts.map(mapAccount),
      categories: categories.map(mapCategory),
      transaction: transaction ? mapTransaction(transaction) : null,
    });
  } catch (e) {
    sendError(res, e);
  }
});

module.exports = router;
