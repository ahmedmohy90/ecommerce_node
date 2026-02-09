const express = require("express");
// const { param } = require("express-validator");
const router = express.Router();
const authService = require("../services/authService");
const authValidator = require("../utils/validators/authValidator");
// const subCategoryRoute = require("./subCategoryRoute");

router.route("/signup").post(authValidator.signupValidator, authService.signup);

router.route("/login").post(authValidator.loginValidator, authService.login);
router.route("/forgot-password").post(authService.forgetPassword);
router.route("/verifyResetCode").post(authService.verifyResetCode);
router.route("/resetCode").post(authService.resetPassword);

module.exports = router;
