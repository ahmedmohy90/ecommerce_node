/* eslint-disable no-console */
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config({ path: "config.env" });

const OrderModel = require("../../models/orderModel");
const UserModel = require("../../models/userModel");
const ProductModel = require("../../models/productModel");

// Connect to database
const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("✅ Database connected successfully");
  } catch (err) {
    console.error("❌ Error connecting to database:", err);
    process.exit(1);
  }
};

// Generate random order data
const generateRandomOrders = async () => {
  try {
    await dbConnection();

    // Get all users and products
    const users = await UserModel.find({});
    const products = await ProductModel.find({});

    if (users.length === 0) {
      console.log("⚠️  No users found. Please create users first.");
      process.exit(0);
    }

    if (products.length === 0) {
      console.log("⚠️  No products found. Please create products first.");
      process.exit(0);
    }

    console.log(`Found ${users.length} users and ${products.length} products`);

    const orders = [];

    // Generate 20 random orders
    for (let i = 0; i < 20; i += 1) {
      // Random user
      const user = users[Math.floor(Math.random() * users.length)];

      // Random number of items (1-5)
      const itemCount = Math.floor(Math.random() * 5) + 1;
      const items = [];

      for (let j = 0; j < itemCount; j += 1) {
        const product =
          products[Math.floor(Math.random() * products.length)];
        const quantity = Math.floor(Math.random() * 3) + 1;

        items.push({
          productId: product._id,
          title: product.name,
          price: product.price,
          image: product.imageCover || "",
          quantity,
          variationId: "",
          brandName: "",
          selectedVariation: {},
        });
      }

      // Calculate totals
      const subtotal = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const shippingCost = Math.floor(Math.random() * 20) + 5;
      const taxCost = subtotal * 0.1; // 10% tax
      const totalAmount = subtotal + shippingCost + taxCost;

      // Random status
      const statuses = ["pending", "shipped", "delivered", "cancelled"];
      const status = statuses[Math.floor(Math.random() * statuses.length)];

      // Random dates
      const orderDate = new Date(
        Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000
      ); // Within last 30 days
      const deliveryDate =
        status === "delivered"
          ? new Date(orderDate.getTime() + Math.random() * 7 * 24 * 60 * 60 * 1000)
          : null;

      orders.push({
        userId: user._id,
        status,
        items,
        totalAmount,
        shippingCost,
        taxCost,
        paymentMethod: ["Cash on Delivery", "Credit Card", "PayPal"][
          Math.floor(Math.random() * 3)
        ],
        shippingAddress: {
          name: user.name,
          phoneNumber: user.phone || "+1234567890",
          street: `${Math.floor(Math.random() * 999) + 1} Main Street`,
          city: ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix"][
            Math.floor(Math.random() * 5)
          ],
          state: ["NY", "CA", "IL", "TX", "AZ"][Math.floor(Math.random() * 5)],
          country: "USA",
          postalCode: `${Math.floor(Math.random() * 90000) + 10000}`,
        },
        billingAddressSameAsShipping: true,
        orderDate,
        deliveryDate,
      });
    }

    // Insert orders
    await OrderModel.deleteMany({}); // Clear existing orders
    const result = await OrderModel.insertMany(orders);

    console.log(`✅ Successfully created ${result.length} random orders`);
    console.log("\nOrder summary:");
    console.log(
      `- Pending: ${result.filter((o) => o.status === "pending").length}`
    );
    console.log(
      `- Shipped: ${result.filter((o) => o.status === "shipped").length}`
    );
    console.log(
      `- Delivered: ${result.filter((o) => o.status === "delivered").length}`
    );
    console.log(
      `- Cancelled: ${result.filter((o) => o.status === "cancelled").length}`
    );

    process.exit(0);
  } catch (error) {
    console.error("❌ Error generating orders:", error);
    process.exit(1);
  }
};

// Run seeder
generateRandomOrders();
