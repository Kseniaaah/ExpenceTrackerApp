const express = require("express");
const {
  getTransactions,
  getTransaction,
  addTransaction,
  editTransaction,
  deleteTransaction,
} = require("../controllers/transaction");
const authenticated = require("../middlewares/authenticated");
const mapTransaction = require("../helpers/mapTransaction");
const { sendError, sendNotFound, sendOk, sendCreated } = require("../helpers/http");

const router = express.Router({ mergeParams: true });

router.get("/", authenticated, async (req, res) => {
  try {
    const transactions = await getTransactions(req.user.id);
    sendOk(res, transactions.map(mapTransaction));
  } catch (e) {
    sendError(res, e);
  }
});

router.get("/:id", authenticated, async (req, res) => {
  try {
    const transaction = await getTransaction(req.user.id, req.params.id);

    if (!transaction) {
      sendNotFound(res, "Transaction not found");
      return;
    }

    sendOk(res, mapTransaction(transaction));
  } catch (e) {
    sendError(res, e);
  }
});

router.post("/", authenticated, async (req, res) => {
  try {
    const transaction = await addTransaction(req.user.id, req.body);
    sendCreated(res, mapTransaction(transaction));
  } catch (e) {
    sendError(res, e);
  }
});

router.patch("/:id", authenticated, async (req, res) => {
  try {
    const transaction = await editTransaction(req.user.id, req.params.id, req.body);

    if (!transaction) {
      sendNotFound(res, "Transaction not found");
      return;
    }

    sendOk(res, mapTransaction(transaction));
  } catch (e) {
    sendError(res, e);
  }
});

router.delete("/:id", authenticated, async (req, res) => {
  try {
    const deletionResult = await deleteTransaction(req.user.id, req.params.id);

    if (!deletionResult.deletedCount) {
      sendNotFound(res, "Transaction not found");
      return;
    }

    res.status(200).send({ error: null });
  } catch (e) {
    sendError(res, e);
  }
});

module.exports = router;
