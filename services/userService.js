/* eslint-disable import/no-extraneous-dependencies */

const bcrypt = require("bcryptjs");
const asyncHandler = require("express-async-handler");

const UserModel = require("../models/userModel");
const factory = require("./handlerFactory");
const ApiError = require("../utils/api_error");
const createToken = require("../utils/createToken");

exports.createUser = factory.createOne(UserModel);

// @desc get all users
// @route GET /api/v1/users
// @access private
exports.getUsers = factory.getAll(UserModel);

// @desc get single category
// @route GET /api/v1/categories/:id
// @access public

exports.getUser = factory.getOne(UserModel);

// @desc update user
// @route PUT /api/v1/users/:id
// @access private
exports.updateUser = asyncHandler(async (req, res, next) => {
  const docs = await UserModel.findByIdAndUpdate(
    req.params.id,
    {
      name: req.body.name,
      slug: req.body.slug,
      phone: req.body.phone,
      profileImg: req.body.profileImg,
      email: req.body.email,
      role: req.body.role,
    },
    {
      new: true,
      runValidators: true,
    }
  );
  if (!docs) {
    return next(new ApiError("No docs for  this ID", 404));
  }
  res.status(200).json({ data: docs });
});

exports.changeUserPasword = asyncHandler(async (req, res, next) => {
  const docs = await UserModel.findByIdAndUpdate(
    req.params.id,
    {
      password: await bcrypt.hash(req.body.password, 12),
      passwordChangedAt: Date.now(),
    },
    {
      new: true,
      runValidators: true,
    }
  );
  if (!docs) {
    return next(new ApiError("No docs for  this ID", 404));
  }
  res.status(200).json({ data: docs });
});

// @desc delete user
// @route DELETE /api/v1/uysers/:id
// @access private

exports.deleteUser = factory.deleteOne(UserModel);

exports.getLoggedUserData = asyncHandler(async (req, res, next) => {
  req.params.id = req.user.id;
  next();
});

exports.updateLoggedUserPassword = asyncHandler(async (req, res, next) => {
  const user = await UserModel.findByIdAndUpdate(
    req.user.id,
    {
      password: await bcrypt.hash(req.body.password, 12),
      passwordChangedAt: Date.now(),
    },
    {
      new: true,
      runValidators: true,
    }
  );
  const token = createToken(user._id);
  if (!user) {
    return next(new ApiError("No docs for  this ID", 404));
  }
  res.status(200).json({
    token,
    data: user,
  });
});

exports.updateLoggedUserData = asyncHandler(async (req, res, next) => {
  const user = await UserModel.findByIdAndUpdate(
    req.user.id,
    {
      name: req.body.name,
      phone: req.body.phone,
      email: req.body.email,
    },
    {
      new: true,
      runValidators: true,
    }
  );
  if (!user) {
    return next(new ApiError("No docs for  this ID", 404));
  }
  res.status(200).json({
    data: user,
  });
});

exports.deleteLoggedUser = asyncHandler(async (req, res, next) => {
  await UserModel.findByIdAndUpdate(req.user.id, {
    active: false,
  });

  res.status(204).json({
    status: "success",
  });
});
