const slugify = require("slugify");
const asyncHandler = require("express-async-handler");

const SubCategoryModel = require("../models/subCategoryModules");
const ApiError = require("../utils/api_error");
const ApiFeatures = require("../utils/apiFeatures");
const factory = require("./handlerFactory");

exports.setCateoryIDForBody = (req, res, next) => {
  if (!req.body.category) req.body.category = req.params.categoryId;
  next();
};
// @desc create subCategory
// @route POST /api/v1/subCategories
// @access private
exports.createCategory = asyncHandler(async (req, res) => {
  // nested Routes

  const { name, category } = req.body;
  const subCategory = await SubCategoryModel.create({
    name,
    slug: slugify(name),
    category,
  });

  res.status(201).json({ data: subCategory });
});

exports.createFilterObject = (req, res, next) => {
  let filteredObject = {};
  if (req.params.categoryId)
    filteredObject = { category: req.params.categoryId };

  req.filteredObject = filteredObject;
  next();
};
// Nested Route categories then subCategories (access subcaregories from categories route)

// GET /api/v1/categories/:categoryId/subCategories

// @desc get all subCategories
// @route GET /api/v1/subCategories
// @access public
exports.getSubCategories = factory.getAll(SubCategoryModel, );
//  asyncHandler(async (req, res) => {
//   const countDocuments = await SubCategoryModel.countDocuments();
//   const apiFeatures = new ApiFeatures(SubCategoryModel.find(), req.query)
//     .paginate(countDocuments)
//     .filter()
//     .sort()
//     .limitFields()
//     .search();

//   const subCategories = await apiFeatures.mongooseQuery;
//   // خد بالك اننا لازم ناخد بالنا و احنا بنستخد populate
//   // لانها بتروح تكلم اتنين querys عشان بنستخدمها
//   //  لو مش محتاج حاجه من
//   // .populate({ path: "category", select: "name -_id" })
//   res.status(200).json({
//     results: subCategories.length,
//     pagination: apiFeatures.pagination,
//     data: subCategories,
//   });
// });

// @desc get single category
// @route GET /api/v1/categories/:id
// @access public

exports.getSubCategory = factory.getOne(SubCategoryModel);
// asyncHandler(async (req, res, next) => {
//   const subCategory = await SubCategoryModel.findById(req.params.id);
//   // .populate({
//   //   path: "category",
//   //   select: "name -_id",
//   // })
//   if (!subCategory) {
//     return next(new ApiError("Sub Category not found", 404));
//   }
//   res.status(200).json({ data: subCategory });
// });

// @desc update category
// @route PUT /api/v1/categories/:id
// @access private
exports.updateCategory = factory.updateOne(SubCategoryModel);
// asyncHandler(async (req, res, next) => {
//   const subCategory = await SubCategoryModel.findByIdAndUpdate(
//     { _id: req.params.id },
//     {
//       name: req.body.name,
//       slug: slugify(req.body.name),
//       category: req.body.category,
//     },
//     {
//       new: true,
//     }
//   );
//   if (!subCategory) {
//     return next(new ApiError("Category not found", 404));
//   }
//   res.status(200).json({ data: subCategory, new: true });
// });

// @desc delete category
// @route DELETE /api/v1/categories/:id
// @access private

exports.deleteSubCategory = factory.deleteOne(SubCategoryModel);

// exports.deleteCategory = asyncHandler(async (req, res, next) => {
//   const subCategory = await SubCategoryModel.findByIdAndDelete(req.params.id);
//   if (!subCategory) {
//     return next(new ApiError("Category not found", 404));
//   }
//   res.status(204).json();
// });
