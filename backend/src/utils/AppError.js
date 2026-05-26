// ─── Custom Error Class ───────────────────────────────────────
class AppError extends Error {
  constructor(message, statusCode, errors = null) {
    super(message);
    this.statusCode = statusCode;
    this.status = statusCode >= 400 && statusCode < 500 ? "fail" : "error";
    this.isOperational = true;
    this.errors = errors;
    Error.captureStackTrace(this, this.constructor);
  }
}

// ─── Async Handler ────────────────────────────────────────────
const catchAsync = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// ─── Global Error Handler Middleware ──────────────────────────
const globalErrorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  // Prisma errors
  if (err.code === "P2002") {
    const field = err.meta?.target?.[0] || "field";
    err = new AppError(`Bu ${field} zaten kullanımda.`, 409);
  }
  if (err.code === "P2025") {
    err = new AppError("Kayıt bulunamadı.", 404);
  }

  // JWT errors
  if (err.name === "JsonWebTokenError") err = new AppError("Geçersiz token.", 401);
  if (err.name === "TokenExpiredError") err = new AppError("Token süresi dolmuş.", 401);

  if (process.env.NODE_ENV === "development") {
    return res.status(err.statusCode).json({
      success: false,
      status: err.status,
      message: err.message,
      errors: err.errors,
      stack: err.stack,
    });
  }

  if (err.isOperational) {
    return res.status(err.statusCode).json({
      success: false,
      status: err.status,
      message: err.message,
      errors: err.errors,
    });
  }

  console.error("💥 Unexpected error:", err);
  res.status(500).json({
    success: false,
    status: "error",
    message: "Bir hata oluştu. Lütfen daha sonra tekrar deneyin.",
  });
};

module.exports = { AppError, catchAsync, globalErrorHandler };
