const { verifyAccessToken } = require("../utils/jwt");
const { AppError } = require("../utils/AppError");
const prisma = require("../config/prisma");

const protect = async (req, res, next) => {
  try {
    const token = req.cookies?.accessToken;

    if (!token) {
      return next(new AppError("Giriş yapmanız gerekiyor.", 401));
    }

    const decoded = verifyAccessToken(token);

    const user = await prisma.user.findFirst({
      where: { id: decoded.id, isActive: true, deletedAt: null },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: true,
      },
    });

    if (!user) {
      return next(new AppError("Kullanıcı bulunamadı veya hesap pasif.", 401));
    }

    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { protect };
