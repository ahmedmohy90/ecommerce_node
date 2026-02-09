const express = require("express");

const router = express.Router();
const addressService = require("../services/addressService");
const authService = require("../services/authService");

// Get addresses for specific user
router.get("/user/:userId", authService.protect, addressService.getUserAddresses);

// Protect all routes
router.use(authService.protect);

// Get all addresses and create new address
router
  .route("/")
  .get(authService.allowedTo("admin", "manager"), addressService.getAddresses)
  .post(addressService.createAddress);

// Operations on single address
router
  .route("/:id")
  .get(addressService.getAddress)
  .put(addressService.updateAddress)
  .delete(addressService.deleteAddress);

module.exports = router;
