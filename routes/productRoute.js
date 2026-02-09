const express = require("express");
const productController = require("../services/productService");
const productValidator = require("../utils/validators/productValidator");

const router = express.Router();

router
  .route("/")
  .get(productController.getProducts)
  .post(
    productValidator.createProductValidator,
    productController.createProduct
  );

router
  .route("/:id")
  .get(productValidator.getProductValidator, productController.getProduct)
  .put(productValidator.updateProductValidator, productController.updateProduct)
  .delete(
    productValidator.deleteProductValidator,
    productController.deleteProduct
  );

module.exports = router;
