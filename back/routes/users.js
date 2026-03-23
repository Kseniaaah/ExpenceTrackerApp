const express = require("express");
const { getUserById, updateUserById } = require("../controllers/user");
const authenticated = require("../middlewares/authenticated");
const mapUser = require("../helpers/mapUser");
const { sendError, sendNotFound, sendOk } = require("../helpers/http");

const router = express.Router({ mergeParams: true });

router.get("/", authenticated, async (req, res) => {
  try {
    const email = req.query.email;

    if (!email || String(req.user.email) !== String(email)) {
      sendOk(res, []);
      return;
    }

    sendOk(res, [mapUser(req.user)]);
  } catch (e) {
    sendError(res, e);
  }
});

router.get("/:id", authenticated, async (req, res) => {
  try {
    const user = await getUserById(req.user, req.params.id);

    if (!user) {
      sendNotFound(res, "User not found");
      return;
    }

    sendOk(res, mapUser(user));
  } catch (e) {
    sendError(res, e);
  }
});

router.patch("/:id", authenticated, async (req, res) => {
  try {
    const user = await updateUserById(req.user, req.params.id, req.body);

    if (!user) {
      sendNotFound(res, "User not found");
      return;
    }

    sendOk(res, mapUser(user));
  } catch (e) {
    sendError(res, e);
  }
});

module.exports = router;
