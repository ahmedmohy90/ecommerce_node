const asyncHandler = require("express-async-handler");
const AddressModel = require("../models/addressModel");
const factory = require("./handlerFactory");

// @desc Get all addresses
// @route GET /api/v1/addresses
// @access Private (admin, manager)
exports.getAddresses = factory.getAll(AddressModel);

// @desc Get single address
// @route GET /api/v1/addresses/:id
// @access Private
exports.getAddress = factory.getOne(AddressModel);

// @desc Create new address
// @route POST /api/v1/addresses
// @access Private
exports.createAddress = factory.createOne(AddressModel);

// @desc Update address
// @route PUT /api/v1/addresses/:id
// @access Private
exports.updateAddress = factory.updateOne(AddressModel);

// @desc Delete address
// @route DELETE /api/v1/addresses/:id
// @access Private
exports.deleteAddress = factory.deleteOne(AddressModel);

// @desc Get user's addresses
// @route GET /api/v1/addresses/user/:userId
// @access Private
exports.getUserAddresses = asyncHandler(async (req, res) => {
  const addresses = await AddressModel.find({ userId: req.params.userId });
  
  res.status(200).json({
    results: addresses.length,
    data: addresses,
  });
});
