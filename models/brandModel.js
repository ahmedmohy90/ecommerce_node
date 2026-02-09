const mongoose = require("mongoose");

// 1) create schema
const brandSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Brand name is required"],
      unique: [true, "Brand name must be unique"],
      MinLength: [3, "Too short Brand name"],
      maxLength: [32, "Too long Brand name"],
    },
    slug: {
      type: String,
      lowercase: true,
    },
    image: String,
  },
  {
    timestamps: true,
  }
);
// 2) create model
const BrandModel = mongoose.model("Brand", brandSchema);

module.exports = BrandModel;
