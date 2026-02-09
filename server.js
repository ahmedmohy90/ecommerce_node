const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");

dotenv.config({ path: "config.env" });
const dbConnection = require("./config/database");
const categoryRoute = require("./routes/categoryRoute");
const subCategoryRoute = require("./routes/subCategoryRoute");
const brandRoute = require("./routes/brandRoute");
const productRoute = require("./routes/productRoute");
const userRoute = require("./routes/userRoute");
const authRoute = require("./routes/authRoute");
const orderRoute = require("./routes/orderRoute");
const bannerRoute = require("./routes/bannerRoute");
const addressRoute = require("./routes/addressRoute");

const ApiError = require("./utils/api_error");
const golobalErrorHandler = require("./middlewares/errorMiddleware");

dbConnection();

//  express app
const app = express();
// استخدم qs عشان يحلل query string إلى كائنات متداخلة
app.set("query parser", "extended"); // now req.query will parse sold[lte]=20 as { sold: { lte: '20' } }

// middleware

app.use(express.json());
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// routes

app.use("/api/v1/categories", categoryRoute);
app.use("/api/v1/subCategories", subCategoryRoute);
app.use("/api/v1/brands", brandRoute);
app.use("/api/v1/products", productRoute);
app.use("/api/v1/auth", authRoute);
app.use("/api/v1/users", userRoute);
app.use("/api/v1/orders", orderRoute);
app.use("/api/v1/banners", bannerRoute);
app.use("/api/v1/addresses", addressRoute);

app.all(/.*/, (req, res, next) => {
  // res.status(404).json({
  //   success: false,
  //   message: "Page not found",
  // });
  next(new ApiError(`cannot find this page ${req.originalUrl}`, 400));
});

// Global Error Handling for express
app.use(golobalErrorHandler);

const PORT = process.env.PORT || 8000;

const server = app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
// handle  rejections outside express
process.on("unhandledRejection", (err) => {
  console.log(err.name, err.message);
  console.log("UNHANDLED REJECTION! Shutting down...");
  server.close(() => {
    process.exit(1);
  });
});
