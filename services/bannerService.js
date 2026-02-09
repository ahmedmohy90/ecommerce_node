const BannerModel = require("../models/bannerModel");
const factory = require("./handlerFactory");

// @desc Get all banners
// @route GET /api/v1/banners
// @access Public
exports.getBanners = factory.getAll(BannerModel);

// @desc Get single banner
// @route GET /api/v1/banners/:id
// @access Public
exports.getBanner = factory.getOne(BannerModel);

// @desc Create new banner
// @route POST /api/v1/banners
// @access Private (admin, manager)
exports.createBanner = factory.createOne(BannerModel);

// @desc Update banner
// @route PUT /api/v1/banners/:id
// @access Private (admin, manager)
exports.updateBanner = factory.updateOne(BannerModel);

// @desc Delete banner
// @route DELETE /api/v1/banners/:id
// @access Private (admin, manager)
exports.deleteBanner = factory.deleteOne(BannerModel);
