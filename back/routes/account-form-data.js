const express = require("express");
const { getAccount } = require("../controllers/account");
const authenticated = require("../middlewares/authenticated");
const mapAccount = require("../helpers/mapAccount");
const { sendError, sendOk } = require("../helpers/http");

const router = express.Router({ mergeParams: true });

router.get("/", authenticated, async (req, res) => {
  try {
    const accountId = req.query.accountId || null;
    const account = accountId ? await getAccount(req.user.id, accountId) : null;

    sendOk(res, {
      account: account ? mapAccount(account) : null,
    });
  } catch (e) {
    sendError(res, e);
  }
});

module.exports = router;
