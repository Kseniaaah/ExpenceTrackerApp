const express = require("express");
const { getHomeCards } = require("../controllers/home");
const authenticated = require("../middlewares/authenticated");
const { sendError, sendOk } = require("../helpers/http");

const router = express.Router({ mergeParams: true });

router.get("/cards", authenticated, async (req, res) => {
  try {
    const cards = await getHomeCards(req.user.id);
    sendOk(res, cards);
  } catch (e) {
    sendError(res, e);
  }
});

module.exports = router;
