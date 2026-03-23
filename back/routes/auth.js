const express = require("express");
const { register, login } = require("../controllers/user");
const mapUser = require("../helpers/mapUser");
const { sendError } = require("../helpers/http");

const router = express.Router({ mergeParams: true });

router.post("/register", async (req, res) => {
  try {
    const { user, token } = await register(
      req.body.login,
      req.body.email,
      req.body.password,
    );

    res
      .status(201)
      .cookie("token", token, { httpOnly: true })
      .send({ error: null, user: mapUser(user) });
  } catch (e) {
    sendError(res, e);
  }
});

router.post("/login", async (req, res) => {
  try {
    const { user, token } = await login(
      req.body.login || req.body.email,
      req.body.password,
    );

    res
      .status(200)
      .cookie("token", token, { httpOnly: true })
      .send({ error: null, user: mapUser(user) });
  } catch (e) {
    sendError(res, e);
  }
});

router.post("/logout", (req, res) => {
  res.status(200).cookie("token", "", { httpOnly: true }).send({ error: null });
});

module.exports = router;
