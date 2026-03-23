const express = require("express");
const {
  getAccounts,
  getAccount,
  addAccount,
  editAccount,
  deleteAccount,
} = require("../controllers/account");
const authenticated = require("../middlewares/authenticated");
const mapAccount = require("../helpers/mapAccount");
const { sendError, sendNotFound, sendOk, sendCreated } = require("../helpers/http");

const router = express.Router({ mergeParams: true });

router.get("/", authenticated, async (req, res) => {
  try {
    const accounts = await getAccounts(req.user.id);
    sendOk(res, accounts.map(mapAccount));
  } catch (e) {
    sendError(res, e);
  }
});

router.get("/:id", authenticated, async (req, res) => {
  try {
    const account = await getAccount(req.user.id, req.params.id);

    if (!account) {
      sendNotFound(res, "Account not found");
      return;
    }

    sendOk(res, mapAccount(account));
  } catch (e) {
    sendError(res, e);
  }
});

router.post("/", authenticated, async (req, res) => {
  try {
    const account = await addAccount(req.user.id, req.body);
    sendCreated(res, mapAccount(account));
  } catch (e) {
    sendError(res, e);
  }
});

router.patch("/:id", authenticated, async (req, res) => {
  try {
    const account = await editAccount(req.user.id, req.params.id, req.body);

    if (!account) {
      sendNotFound(res, "Account not found");
      return;
    }

    sendOk(res, mapAccount(account));
  } catch (e) {
    sendError(res, e);
  }
});

router.delete("/:id", authenticated, async (req, res) => {
  try {
    const deletionResult = await deleteAccount(req.user.id, req.params.id);

    if (!deletionResult.deletedCount) {
      sendNotFound(res, "Account not found");
      return;
    }

    res.status(200).send({ error: null });
  } catch (e) {
    sendError(res, e);
  }
});

module.exports = router;
