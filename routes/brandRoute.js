const express = require("express");
// const { param } = require("express-validator");
const router = express.Router();
const brandService = require("../services/brandService");
// const subCategoryRoute = require("./subCategoryRoute");

const brandValidator = require("../utils/validators/brandValidator");

router
  .route("/")
  .get(brandService.getBrands)
  .post(brandValidator.createBrandValidator, brandService.createBrand);

router
  .route("/:id")
  .get(
    // 1) add rules
    brandValidator.getBrandValidator,
    brandService.getBrand
  )
  .put(brandValidator.updateBrandValidator, brandService.updateBrand)
  .delete(brandValidator.deleteBrandValidator, brandService.deleteBrand);

module.exports = router;
