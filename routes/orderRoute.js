const express = require("express");

const router = express.Router();
const orderService = require("../services/orderService");
const authService = require("../services/authService");

// Get orders for specific user
router.get("/user/:userId", authService.protect, orderService.getUserOrders);

// Protect all routes
router.use(authService.protect);

// Get all orders and create new order
router
  .route("/")
  .get(authService.allowedTo("admin", "manager"), orderService.getOrders)
  .post(orderService.createOrder);

// Operations on single order
router
  .route("/:id")
  .get(orderService.getOrder)
  .put(authService.allowedTo("admin", "manager"), orderService.updateOrder)
  .delete(authService.allowedTo("admin", "manager"), orderService.deleteOrder);

module.exports = router;
