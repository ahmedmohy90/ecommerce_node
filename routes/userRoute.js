const express = require("express");
// const { param } = require("express-validator");
const router = express.Router();
const userService = require("../services/userService");
const userValidator = require("../utils/validators/userValidator");
// const subCategoryRoute = require("./subCategoryRoute");
const authService = require("../services/authService");

router.use(authService.protect);
router.get("/me", userService.getLoggedUserData, userService.getUser);

router.put("/changeMyPassword", userService.updateLoggedUserPassword);

router.post(
  "/updateMe",
  userValidator.updateLoggedUserValidator,
  userService.updateLoggedUserData
);

router.delete("/deleteMe", userService.deleteLoggedUser);

router.use(authService.allowedTo("admin", "manager"));
router
  .route("/")
  .get(userService.getUsers)
  .post(userValidator.createUserValidator, userService.createUser);
router
  .route("/changePassword/:id")
  .put(userValidator.changeUserPaswordValidator, userService.changeUserPasword);
router
  .route("/:id")
  .get(
    // 1) add rules
    userValidator.getUserValidator,
    userService.getUser
  )
  .put(userValidator.updateUserValidator, userService.updateUser)
  .delete(userValidator.deleteUserValidator, userService.deleteUser);

module.exports = router;
