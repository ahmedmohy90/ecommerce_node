const slugify = require("slugify");
const { check } = require("express-validator");
const validatorMiddleware = require("../../middlewares/validatorMiddleware");
const Category = require("../../models/categoryModel");
const SubCategory = require("../../models/subCategoryModules");
const ApiError = require("../api_error");

exports.createProductValidator = [
  check("name")
    .notEmpty()
    .withMessage("Product Required")
    .isLength({ min: 3 })
    .withMessage("Too short product name")
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  check("description")
    .notEmpty()
    .withMessage("Product description is required")
    .isLength({ min: 20 })
    .withMessage("Too short product description"),
  check("quantity")
    .notEmpty()
    .withMessage("Product quantity is required")
    .isNumeric()
    .withMessage("Product quantity must be a number"),
  check("sold")
    .optional()
    .isNumeric()
    .withMessage("Product sold must be a number"),
  check("price")
    .notEmpty()
    .withMessage("Product price is required")
    .isNumeric()
    .withMessage("Product price must be a number"),

  check("priceAfterDiscount")
    .optional()
    .toFloat()
    .isNumeric()
    .withMessage("Product priceAfterDiscount must be a number")
    .custom((value, { req }) => {
      if (req.body.price <= value) {
        throw new Error(
          "Product priceAfterDiscount must be lower than product price"
        );
      }
      return true;
    }),
  check("availableColors")
    .optional()
    .isArray()
    .withMessage("Product availableColors must be an array"),
  check("imageCover").notEmpty().withMessage("Product imageCover is required"),

  check("images")
    .optional()
    .isArray()
    .withMessage("Product images must be an array"),

  check("category")
    .notEmpty()
    .withMessage("Product category is required")
    .isMongoId()
    .withMessage("Invalid category id format")
    .custom(async (categoryId) => {
      const category = await Category.findById(categoryId);
      if (!category) {
        throw new Error(`No category for this id ${categoryId}`);
      }
      return true;
    }),

  check("subCategory")
    .optional()
    .isMongoId()
    .withMessage("Invalid subCategory id format")
    .custom((subCategoryIds) =>
      SubCategory.find({ _id: { $exists: true, $in: subCategoryIds } }).then(
        (subCategories) => {
          if (
            subCategories.length < 1 ||
            subCategories.length !== subCategoryIds.length
          ) {
            throw new Error(`No subCategory for this id ${subCategoryIds}`);
          }
          return true;
        }
      )
    )
    .custom((subCategoryIds, { req }) =>
      SubCategory.find({ category: req.body.category }).then(
        (subCategories) => {
          console.log(`subCategoryIds--------------1${subCategoryIds}`);
          const subCatsIds = [];
          subCategories.forEach((subCat) => {
            console.log(`subCategoryIds--------------2${subCat._id}`);
            subCatsIds.push(subCat._id.toString());
            console.log(`subCategoryIds--------------3${subCatsIds}`);
          });
          const checker = subCategoryIds.every((subCategoryId) =>
            subCatsIds.includes(subCategoryId)
          );
          console.log("checker");
          console.log(checker);

          if (!checker) {
            console.log("checker2");
            return Promise.reject(
              new Error(`SubCategory not belong to this category`)
            );
          }
        }
      )
    ),
  check("brand").optional().isMongoId().withMessage("Invalid brand id format"),

  check("ratingsAverage")
    .optional()
    .isNumeric()
    .withMessage("Product ratingsAverage must be a number")
    .isLength({ min: 1, max: 5 })
    .withMessage("Product ratingsAverage must be between 1 and 5"),

  check("ratingsQuantity")
    .optional()
    .isNumeric()
    .withMessage("Product ratingsQuantity must be a number"),
  validatorMiddleware,
];

exports.getProductValidator = [
  check("id").isMongoId().withMessage("Invalid product id format"),
  validatorMiddleware,
];
exports.updateProductValidator = [
  check("id").isMongoId().withMessage("Invalid product id format"),
  check("name")
    .optional()
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  validatorMiddleware,
];
exports.deleteProductValidator = [
  check("id").isMongoId().withMessage("Invalid product id format"),
  validatorMiddleware,
];
