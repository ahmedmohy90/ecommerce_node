const asyncHandler = require("express-async-handler");
const OrderModel = require("../models/orderModel");
const factory = require("./handlerFactory");

// @desc Get all orders
// @route GET /api/v1/orders
// @access Private (admin, manager)
exports.getOrders = factory.getAll(OrderModel);

// @desc Get single order
// @route GET /api/v1/orders/:id
// @access Private (admin, manager, user - if own order)
exports.getOrder = factory.getOne(OrderModel);

// @desc Create new order
// @route POST /api/v1/orders
// @access Private (authenticated users)
exports.createOrder = factory.createOne(OrderModel);

// @desc Update order
// @route PUT /api/v1/orders/:id
// @access Private (admin, manager)
exports.updateOrder = factory.updateOne(OrderModel);

// @desc Delete order
// @route DELETE /api/v1/orders/:id
// @access Private (admin, manager)
exports.deleteOrder = factory.deleteOne(OrderModel);

// @desc Get user's orders
// @route GET /api/v1/orders/user/:userId
// @access Private
exports.getUserOrders = asyncHandler(async (req, res) => {
  const orders = await OrderModel.find({ userId: req.params.userId })
    .sort({ orderDate: -1 })
    .populate("items.productId", "name price");
  
  res.status(200).json({
    results: orders.length,
    data: orders,
  });
});
