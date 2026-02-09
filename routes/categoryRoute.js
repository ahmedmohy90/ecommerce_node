const express = require("express");
// const { param } = require("express-validator");
const router = express.Router();
const categoryService = require("../services/categoryService");
const subCategoryRoute = require("./subCategoryRoute");
const authService = require("../services/authService");

const {
  getCategoryValidator,
  createCategoryValidator,
  updateCategoryValidator,
  deleteCategoryValidator,
} = require("../utils/validators/categoryValidator");

// لو جالك اي route بالشكل ده وديها ل subCategoriesRoute
router.use("/:categoryId/subCategories", subCategoryRoute);
router
  .route("/")
  .get(authService.protect, categoryService.getCategories)
  .post(
    authService.protect,
    authService.allowedTo("admin", "manager"),
    createCategoryValidator,
    categoryService.createCategory
  );

router
  .route("/:id")
  .get(
    authService.protect,
    // 1) add rules
    getCategoryValidator,
    categoryService.getCategory
  )
  .put(
    authService.protect,
    updateCategoryValidator,
    categoryService.updateCategory
  )
  .delete(
    authService.protect,
    deleteCategoryValidator,
    categoryService.deleteCategory
  );

module.exports = router;
