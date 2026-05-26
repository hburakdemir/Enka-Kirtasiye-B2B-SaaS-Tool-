const { AppError } = require("../utils/AppError");

/**
 * Restrict access to specific roles
 * Usage: restrictTo("SELLER", "DESIGNER")
 */
const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AppError("Giriş yapmanız gerekiyor.", 401));
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new AppError(
          `Bu işlem için yetkiniz bulunmamaktadır. Gerekli rol: ${roles.join(", ")}`,
          403
        )
      );
    }

    next();
  };
};

module.exports = { restrictTo };
