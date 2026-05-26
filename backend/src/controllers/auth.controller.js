const authService = require("../services/auth.service");
const { catchAsync } = require("../utils/AppError");
const { setTokenCookies, clearTokenCookies } = require("../utils/jwt");

const authController = {
  register: catchAsync(async (req, res) => {
    const user = await authService.register(req.body);
    res.status(201).json({ success: true, message: "Kayıt başarılı.", data: { user } });
  }),

  login: catchAsync(async (req, res) => {
    const { user, accessToken, refreshToken } = await authService.login(req.body, req);
    setTokenCookies(res, accessToken, refreshToken);
    res.json({ success: true, message: "Giriş başarılı.", data: { user } });
  }),

  refresh: catchAsync(async (req, res) => {
    const token = req.cookies?.refreshToken;
    if (!token) return res.status(401).json({ success: false, message: "Refresh token bulunamadı." });

    const { accessToken, refreshToken } = await authService.refreshToken(token);
    setTokenCookies(res, accessToken, refreshToken);
    res.json({ success: true, message: "Token yenilendi." });
  }),

  logout: catchAsync(async (req, res) => {
    await authService.logout(req.user.id, req);
    clearTokenCookies(res);
    res.json({ success: true, message: "Çıkış yapıldı." });
  }),

  getMe: catchAsync(async (req, res) => {
    const user = await authService.getMe(req.user.id);
    res.json({ success: true, data: { user } });
  }),

  forgotPassword: catchAsync(async (req, res) => {
    await authService.forgotPassword(req.body);
    res.json({ success: true, message: "Şifre sıfırlama bağlantısı email adresinize gönderildi." });
  }),

  resetPassword: catchAsync(async (req, res) => {
    await authService.resetPassword(req.body);
    res.json({ success: true, message: "Şifreniz başarıyla güncellendi." });
  }),
};

module.exports = authController;
