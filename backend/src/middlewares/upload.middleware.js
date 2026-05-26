const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { AppError } = require("../utils/AppError");

const uploadDir = process.env.UPLOAD_DIR || "uploads";

// Ensure upload directory exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, uniqueName);
  },
});

const imageFilter = (req, file, cb) => {
  const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new AppError("Sadece resim dosyaları yüklenebilir (jpeg, png, webp, gif).", 400), false);
  }
};

const upload = multer({
  storage,
  fileFilter: imageFilter,
  limits: {
    fileSize: parseInt(process.env.UPLOAD_MAX_SIZE) || 10 * 1024 * 1024, // 10MB
  },
});

// Helper: array upload with max count
const uploadOrderImages = upload.array("images", parseInt(process.env.UPLOAD_MAX_FILES) || 10);
const uploadGalleryImage = upload.single("image");

// Multer error handler wrapper
const handleMulterError = (uploadFn) => (req, res, next) => {
  uploadFn(req, res, (err) => {
    if (!err) return next();
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return next(new AppError("Dosya boyutu çok büyük. Maksimum 10MB.", 400));
      }
      if (err.code === "LIMIT_FILE_COUNT") {
        return next(new AppError("Çok fazla dosya. Maksimum 10 dosya.", 400));
      }
      return next(new AppError(err.message, 400));
    }
    next(err);
  });
};

module.exports = {
  uploadOrderImages: handleMulterError(uploadOrderImages),
  uploadGalleryImage: handleMulterError(uploadGalleryImage),
};
