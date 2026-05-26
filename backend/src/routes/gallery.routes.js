const express = require("express");
const router = express.Router();

const galleryController = require("../controllers/gallery.controller");
const { protect } = require("../middlewares/auth.middleware");
const { restrictTo } = require("../middlewares/rbac.middleware");
const { uploadGalleryImage } = require("../middlewares/upload.middleware");
const { validate, galleryImageSchema } = require("../validators/schemas");

// Public — anyone can view gallery
router.get("/", galleryController.getAll);

// Seller only — manage gallery
router.use(protect, restrictTo("SELLER"));
router.post("/", uploadGalleryImage, validate(galleryImageSchema), galleryController.create);
router.delete("/:id", galleryController.delete);

module.exports = router;
