const slugify = require("slugify");
const asyncHandler = require("express-async-handler");
const ApiFeatures = require("../utils/apiFeatures");
const CategoryModel = require("../models/categoryModel");
const ApiError = require("../utils/api_error");
const factory = require("./handlerFactory");

// @desc get all categories
// @route GET /api/v1/categories
// @access public
exports.getCategories = factory.getAll(CategoryModel);
//  asyncHandler(async (req, res) => {
//   const countDocuments = await CategoryModel.countDocuments();
//   const apiFeatures = new ApiFeatures(CategoryModel.find(), req.query)
//     .paginate(countDocuments)
//     .filter()
//     .sort()
//     .limitFields()
//     .search();

//   const categories = await apiFeatures.mongooseQuery;
//   res.status(200).json({
//     results: categories.length,
//     pagination: apiFeatures.pagination,
//     data: categories,
//   });
// });
// @desc get single category
// @route GET /api/v1/categories/:id
// @access public

exports.getCategory = factory.getOne(CategoryModel);
// asyncHandler(async (req, res, next) => {
//   const category = await CategoryModel.findById(req.params.id);
//   if (!category) {
//     return next(new ApiError("Category not found", 404));
//   }
//   res.status(200).json({ data: category });
// });
// @desc update category
// @route PUT /api/v1/categories/:id
// @access private
exports.updateCategory = factory.updateOne(CategoryModel);
// asyncHandler(async (req, res, next) => {
//   const category = await CategoryModel.findByIdAndUpdate(
//     { _id: req.params.id },
//     {
//       name: req.body.name,
//       slug: slugify(req.body.name),
//     },
//     {
//       new: true,
//     }
//   );
//   if (!category) {
//     return next(new ApiError("Category not found", 404));
//   }
//   res.status(200).json({ data: category, new: true });
// });

// @desc delete category
// @route DELETE /api/v1/categories/:id
// @access private

exports.deleteCategory = factory.deleteOne(CategoryModel);

// exports.deleteCategory = asyncHandler(async (req, res, next) => {
//   const category = await CategoryModel.findByIdAndDelete(req.params.id);
//   if (!category) {
//     return next(new ApiError("Category not found", 404));
//   }
//   res.status(204).json();
// });

// @desc create category
// @route POST /api/v1/categories
// @access private
exports.createCategory = factory.createOne(CategoryModel);
