
const express = require("express");

const router = express.Router();
const bannerService = require("../services/bannerService");
const authService = require("../services/authService");

// Public route to get all banners
router.get("/", bannerService.getBanners);
router.get("/:id", bannerService.getBanner);

// Protect routes for admin/manager only
router.use(authService.protect, authService.allowedTo("admin", "manager"));

router.post("/", bannerService.createBanner);

router
  .route("/:id")
  .put(bannerService.updateBanner)
  .delete(bannerService.deleteBanner);

module.exports = router;
