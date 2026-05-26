const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");
const { protect } = require("../middlewares/auth.middleware");
const { validate, registerSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema } = require("../validators/schemas");

// Public routes
router.post("/register", validate(registerSchema), authController.register);
router.post("/login", validate(loginSchema), authController.login);
router.post("/refresh", authController.refresh);
router.post("/forgot-password", validate(forgotPasswordSchema), authController.forgotPassword);
router.post("/reset-password", validate(resetPasswordSchema), authController.resetPassword);

// Protected routes
router.use(protect);
router.post("/logout", authController.logout);
router.get("/me", authController.getMe);

module.exports = router;
