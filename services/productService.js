const slugify = require("slugify");
const asyncHandler = require("express-async-handler");
const ApiError = require("../utils/api_error");
const ApiFeatures = require("../utils/apiFeatures");
const ProductModel = require("../models/productModel");
const factory = require("./handlerFactory");

exports.getProducts = factory.getAll(ProductModel);
// asyncHandler(async (req, res) => {
//   const countDocuments = await ProductModel.countDocuments();
//   const apiFeatures = new ApiFeatures(ProductModel.find(), req.query)
//     .paginate(countDocuments)
//     .filter()
//     .sort()
//     .limitFields()
//     .search();

//   const products = await apiFeatures.mongooseQuery;
//   res.status(200).json({
//     results: products.length,
//     pagination: apiFeatures.pagination,
//     data: products,
//   });
// });

exports.createProduct = factory.createOne(ProductModel);
// asyncHandler(async (req, res) => {
//   const {
//     name,
//     description,
//     quantity,
//     sold,
//     price,
//     priceAfterDiscount,
//     colors,
//     imageCover,
//     images,
//     category,
//     subCategory,
//     brand,
//     ratingsAverage,
//     ratingsQuantity,
//   } = req.body;

//   const product = await ProductModel.create({
//     name,
//     slug: slugify(name),
//     description,
//     quantity,
//     sold,
//     price,
//     priceAfterDiscount,
//     colors,
//     imageCover,
//     images,
//     category,
//     subCategory,
//     brand,
//     ratingsAverage,
//     ratingsQuantity,
//   });
//   res.status(201).json({ data: product });
// });

exports.getProduct = factory.getOne(ProductModel, "category");
// asyncHandler(async (req, res, next) => {
//   const product = await ProductModel.findById(req.params.id).populate({
//     path: "category",
//     select: "name",
//   });
//   if (!product) {
//     return next(new ApiError("Product not found", 404));
//   }
//   res.status(200).json({ data: product });
// });

exports.updateProduct = factory.updateOne(ProductModel);
// asyncHandler(async (req, res, next) => {
//   const product = await ProductModel.findByIdAndUpdate(
//     { _id: req.params.id },
//     {
//       name: req.body.name,
//       slug: slugify(req.body.name),
//       category: req.body.category,
//       subCategory: req.body.subCategory,
//       brand: req.body.brand,
//       price: req.body.price,
//     },
//     {
//       new: true,
//     }
//   ).populate({
//     path: "category",
//     select: "name",
//   });
//   if (!product) {
//     return next(new ApiError("Product not found", 404));
//   }
//   res.status(200).json({ data: product, new: true });
// });

exports.deleteProduct = factory.deleteOne(ProductModel);

// exports.deleteProduct = asyncHandler(async (req, res, next) => {
//   const product = await ProductModel.findByIdAndDelete(req.params.id);
//   if (!product) {
//     return next(new ApiError("Product not found", 404));
//   }
//   res.status(204).json();
// });
