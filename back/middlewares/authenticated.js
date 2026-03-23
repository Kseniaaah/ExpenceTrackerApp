const { verify } = require("../helpers/token");
const User = require("../models/User");
const { sendError } = require("../helpers/http");

module.exports = async function (req, res, next) {
  try {
    const token = req.cookies.token;

    if (!token) {
      sendError(res, new Error("Access denied"), 401);
      return;
    }

    const tokenData = verify(token);
    const user = await User.findOne({ _id: tokenData.id });

    if (!user) {
      sendError(res, new Error("Authenticated user not found"), 401);
      return;
    }

    req.user = user;
    next();
  } catch (e) {
    sendError(res, new Error("Access denied"), 401);
  }
};
