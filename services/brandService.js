const BrandModel = require("../models/brandModel");
const factory = require("./handlerFactory");

// @desc get all categories
// @route GET /api/v1/categories
// @access public
exports.getBrands = factory.getAll(BrandModel);
// asyncHandler(async (req, res) => {
//   const countDocuments = await BrandModel.countDocuments();
//   const apiFeatures = new ApiFeatures(BrandModel.find(), req.query)
//     .paginate(countDocuments)
//     .filter()
//     .sort()
//     .limitFields()
//     .search();

//   const brands = await apiFeatures.mongooseQuery;
//   res.status(200).json({
//     results: brands.length,
//     pagination: apiFeatures.pagination,
//     data: brands,
//   });
// });
// @desc get single category
// @route GET /api/v1/categories/:id
// @access public

exports.getBrand = factory.getOne(BrandModel);
//  asyncHandler(async (req, res, next) => {
//   const brand = await BrandModel.findById(req.params.id);
//   if (!brand) {
//     return next(new ApiError("Brand not found", 404));
//   }
//   res.status(200).json({ data: brand });
// });
// @desc update category
// @route PUT /api/v1/categories/:id
// @access private
exports.updateBrand = factory.updateOne(BrandModel);
// asyncHandler(async (req, res, next) => {
//   const brand = await BrandModel.findByIdAndUpdate(
//     { _id: req.params.id },

//     // kona 3amilna kda
//      //   {
//     //     name: req.body.name,
//     //     slug: slugify(req.body.name),
//     //   },
//     //  bas han5aliha generic aktar
//     // 5od balak b2a mn slugify name han3mlha middleware 3ashan hya mish 7aga rag3a f al body
//     req.body,
//     {
//       new: true,
//     }
//   );
//   if (!brand) {
//     return next(
//       new ApiError(`Brand not found with this ${req.params.id}`, 404)
//     );
//   }
//   res.status(200).json({ data: brand, new: true });
// });

// @desc delete category
// @route DELETE /api/v1/categories/:id
// @access private

exports.deleteBrand = factory.deleteOne(BrandModel);

// exports.deleteBrand = asyncHandler(async (req, res, next) => {
//   const brand = await BrandModel.findByIdAndDelete(req.params.id);
//   if (!brand) {
//     return next(new ApiError("Brand not found", 404));
//   }
//   res.status(204).json();
// });

// @desc create brand
// @route POST /api/v1/brands
// @access private
exports.createBrand = factory.createOne(BrandModel);
