const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: [true, "Order must belong to a user"],
    },
    status: {
      type: String,
      enum: ["pending", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    items: [
      {
        productId: {
          type: mongoose.Schema.ObjectId,
          ref: "Product",
          required: true,
        },
        title: String,
        price: Number,
        image: String,
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
        variationId: String,
        brandName: String,
        selectedVariation: mongoose.Schema.Types.Mixed,
      },
    ],
    totalAmount: {
      type: Number,
      required: [true, "Total amount is required"],
      min: 0,
    },
    shippingCost: {
      type: Number,
      default: 0,
    },
    taxCost: {
      type: Number,
      default: 0,
    },
    paymentMethod: {
      type: String,
      default: "Cash on Delivery",
    },
    shippingAddress: {
      name: String,
      phoneNumber: String,
      street: String,
      city: String,
      state: String,
      country: String,
      postalCode: String,
    },
    billingAddress: {
      name: String,
      phoneNumber: String,
      street: String,
      city: String,
      state: String,
      country: String,
      postalCode: String,
    },
    billingAddressSameAsShipping: {
      type: Boolean,
      default: true,
    },
    orderDate: {
      type: Date,
      default: Date.now,
    },
    deliveryDate: Date,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Order", orderSchema);
