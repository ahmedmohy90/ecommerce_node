const express = require("express");
// const { param } = require("express-validator");
const subCategoryService = require("../services/subCategoryService");
const subCategoryValidator = require("../utils/validators/subCategoryValidator");

// بتخليني اعمل access ل param mn resource tanya ali howa da "/:categoryId/subCategories"
//  موجود جوه category route
// ex : we need to access categoryId from category router
const router = express.Router({ mergeParams: true });

router
  .route("/")
  .get(
    subCategoryService.createFilterObject,
    subCategoryService.getSubCategories
  )
  .post(
    subCategoryService.setCateoryIDForBody,
    subCategoryValidator.createSubCategoryValidator,
    subCategoryService.createCategory
  );

router
  .route("/:id")
  .get(
    subCategoryValidator.getSubCategoryValidator,
    subCategoryService.getSubCategory
  )
  .put(
    subCategoryValidator.updateSubCategoryValidator,
    subCategoryService.updateCategory
  )
  .delete(
    subCategoryValidator.deleteSubCategoryValidator,
    subCategoryService.deleteSubCategory
  );
module.exports = router;
