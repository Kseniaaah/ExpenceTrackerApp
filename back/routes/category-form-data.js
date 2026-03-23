const express = require("express");
const { getCategory } = require("../controllers/category");
const authenticated = require("../middlewares/authenticated");
const mapCategory = require("../helpers/mapCategory");
const { sendError, sendOk } = require("../helpers/http");

const router = express.Router({ mergeParams: true });

router.get("/", authenticated, async (req, res) => {
  try {
    const categoryId = req.query.categoryId || null;
    const category = categoryId ? await getCategory(req.user.id, categoryId) : null;

    sendOk(res, {
      category: category ? mapCategory(category) : null,
    });
  } catch (e) {
    sendError(res, e);
  }
});

module.exports = router;
