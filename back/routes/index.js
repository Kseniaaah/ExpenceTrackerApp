const express = require("express");

const router = express.Router({ mergeParams: true });

router.use("/auth", require("./auth"));
router.use("/accounts", require("./accounts"));
router.use("/categories", require("./categories"));
router.use("/transactions", require("./transactions"));
router.use("/home", require("./home"));
router.use("/users", require("./users"));
router.use("/transaction-form-data", require("./transaction-form-data"));
router.use("/account-form-data", require("./account-form-data"));
router.use("/category-form-data", require("./category-form-data"));

module.exports = router;
