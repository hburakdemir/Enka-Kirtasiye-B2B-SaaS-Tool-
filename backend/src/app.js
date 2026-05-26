const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const mongoSanitize = require("express-mongo-sanitize");
const path = require("path");

const { globalErrorHandler } = require("./utils/AppError");
const authRoutes = require("./routes/auth.routes");
const orderRoutes = require("./routes/order.routes");
const galleryRoutes = require("./routes/gallery.routes");

const app = express();

// ─── Security Middleware ──────────────────────────────────────
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// ─── Rate Limiting ────────────────────────────────────────────
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Çok fazla istek gönderildi. Lütfen daha sonra tekrar deneyin." },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: "Çok fazla giriş denemesi. 15 dakika bekleyin." },
});

app.use("/api", globalLimiter);
app.use("/api/auth/login", authLimiter);
app.use("/api/auth/register", authLimiter);
app.use("/api/auth/forgot-password", authLimiter);

// ─── Body Parsers ─────────────────────────────────────────────
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());

// ─── Sanitization (NoSQL Injection protection) ────────────────
app.use(mongoSanitize());

// ─── Static Files (uploads) ───────────────────────────────────
app.use("/uploads", express.static(path.join(process.cwd(), process.env.UPLOAD_DIR || "uploads")));

// ─── API Routes ───────────────────────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/gallery", galleryRoutes);

// ─── Health Check ─────────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Server is running.", env: process.env.NODE_ENV });
});

// ─── 404 Handler ─────────────────────────────────────────────
app.all("*", (req, res) => {
  res.status(404).json({ success: false, message: `Route bulunamadı: ${req.originalUrl}` });
});

// ─── Global Error Handler ─────────────────────────────────────
app.use(globalErrorHandler);

module.exports = app;
