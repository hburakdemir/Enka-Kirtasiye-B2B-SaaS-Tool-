const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const prisma = require("../config/prisma");
const { AppError } = require("../utils/AppError");
const {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} = require("../utils/jwt");
const mailService = require("../emails/mailService");
const auditLog = require("../utils/auditLog");

const SALT_ROUNDS = 12;

const authService = {
  // ─── Register ─────────────────────────────────────────────
  register: async ({ firstName, lastName, email, password }) => {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) throw new AppError("Bu email zaten kullanımda.", 409);

    const hashed = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await prisma.user.create({
      data: { firstName, lastName, email, password: hashed },
      select: { id: true, firstName: true, lastName: true, email: true, role: true },
    });

    return user;
  },

  // ─── Login ────────────────────────────────────────────────
  login: async ({ email, password }, req) => {
    const user = await prisma.user.findFirst({
      where: { email, isActive: true, deletedAt: null },
    });

    if (!user) throw new AppError("Email veya şifre hatalı.", 401);

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new AppError("Email veya şifre hatalı.", 401);

    const payload = { id: user.id, role: user.role };
    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken },
    });

    await auditLog({
      userId: user.id,
      action: "LOGIN",
      entity: "User",
      entityId: user.id,
      req,
    });

    const { password: _, refreshToken: __, ...safeUser } = user;
    return { user: safeUser, accessToken, refreshToken };
  },

  // ─── Refresh Token ────────────────────────────────────────
  refreshToken: async (token) => {
    const decoded = verifyRefreshToken(token);

    const user = await prisma.user.findFirst({
      where: { id: decoded.id, refreshToken: token, isActive: true, deletedAt: null },
    });

    if (!user) throw new AppError("Geçersiz refresh token.", 401);

    const payload = { id: user.id, role: user.role };
    const newAccessToken = signAccessToken(payload);
    const newRefreshToken = signRefreshToken(payload);

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken: newRefreshToken },
    });

    return { accessToken: newAccessToken, refreshToken: newRefreshToken };
  },

  // ─── Logout ───────────────────────────────────────────────
  logout: async (userId, req) => {
    await prisma.user.update({
      where: { id: userId },
      data: { refreshToken: null },
    });

    await auditLog({
      userId,
      action: "LOGOUT",
      entity: "User",
      entityId: userId,
      req,
    });
  },

  // ─── Forgot Password ──────────────────────────────────────
  forgotPassword: async ({ email }) => {
    const user = await prisma.user.findFirst({
      where: { email, isActive: true, deletedAt: null },
    });

    // Always return success to prevent email enumeration
    if (!user) return;

    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetExpiry = new Date(
      Date.now() + (parseInt(process.env.RESET_TOKEN_EXPIRES_IN) || 3600000)
    );

    await prisma.user.update({
      where: { id: user.id },
      data: {
        resetPasswordToken: resetToken,
        resetPasswordExpiry: resetExpiry,
      },
    });

    const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${resetToken}`;
    await mailService.sendForgotPassword(user, resetUrl);
  },

  // ─── Reset Password ───────────────────────────────────────
  resetPassword: async ({ token, password }) => {
    const user = await prisma.user.findFirst({
      where: {
        resetPasswordToken: token,
        resetPasswordExpiry: { gt: new Date() },
        isActive: true,
        deletedAt: null,
      },
    });

    if (!user) throw new AppError("Token geçersiz veya süresi dolmuş.", 400);

    const hashed = await bcrypt.hash(password, SALT_ROUNDS);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        password: hashed,
        resetPasswordToken: null,
        resetPasswordExpiry: null,
        refreshToken: null, // Invalidate all sessions
      },
    });

    await mailService.sendPasswordResetSuccess(user);
  },

  // ─── Get Me ───────────────────────────────────────────────
  getMe: async (userId) => {
    const user = await prisma.user.findFirst({
      where: { id: userId, isActive: true, deletedAt: null },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    if (!user) throw new AppError("Kullanıcı bulunamadı.", 404);
    return user;
  },
};

module.exports = authService;
