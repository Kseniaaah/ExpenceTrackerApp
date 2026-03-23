const express = require("express");
const {
  getCategories,
  getCategory,
  addCategory,
  editCategory,
  deleteCategory,
} = require("../controllers/category");
const authenticated = require("../middlewares/authenticated");
const mapCategory = require("../helpers/mapCategory");
const { sendError, sendNotFound, sendOk, sendCreated } = require("../helpers/http");

const router = express.Router({ mergeParams: true });

router.get("/", authenticated, async (req, res) => {
  try {
    const categories = await getCategories(req.user.id);
    sendOk(res, categories.map(mapCategory));
  } catch (e) {
    sendError(res, e);
  }
});

router.get("/:id", authenticated, async (req, res) => {
  try {
    const category = await getCategory(req.user.id, req.params.id);

    if (!category) {
      sendNotFound(res, "Category not found");
      return;
    }

    sendOk(res, mapCategory(category));
  } catch (e) {
    sendError(res, e);
  }
});

router.post("/", authenticated, async (req, res) => {
  try {
    const category = await addCategory(req.user.id, req.body);
    sendCreated(res, mapCategory(category));
  } catch (e) {
    sendError(res, e);
  }
});

router.patch("/:id", authenticated, async (req, res) => {
  try {
    const category = await editCategory(req.user.id, req.params.id, req.body);

    if (!category) {
      sendNotFound(res, "Category not found");
      return;
    }

    sendOk(res, mapCategory(category));
  } catch (e) {
    sendError(res, e);
  }
});

router.delete("/:id", authenticated, async (req, res) => {
  try {
    const deletionResult = await deleteCategory(req.user.id, req.params.id);

    if (!deletionResult.deletedCount) {
      sendNotFound(res, "Category not found");
      return;
    }

    res.status(200).send({ error: null });
  } catch (e) {
    sendError(res, e);
  }
});

module.exports = router;
