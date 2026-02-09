const mongoose = require("mongoose");

const SubCategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: [true, "SubCategory name is required"],
      unique: [true, "SubCategory name must be unique"],
      MinLength: [2, "Too short SubCategory name"],
      maxLength: [32, "Too long SubCategory name"],
    },
    slug: {
      type: String,
      lowercase: true,
    },
    image: String,
    category: {
      type: mongoose.Schema.ObjectId,
      ref: "Category",
      required: [true, "SubCategory must belong to a category"],
    },
  },
  { timestamps: true }
);
const SubCategoryModel = mongoose.model("SubCategoryModel", SubCategorySchema);

module.exports = SubCategoryModel;
