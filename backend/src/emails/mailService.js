const { transporter } = require("../config/mailer");
const templates = require("./templates");

const sendMail = async ({ to, subject, html }) => {
  try {
    await transporter.sendMail({
      from: process.env.MAIL_FROM,
      to,
      subject,
      html,
    });
  } catch (err) {
    // Log but don't crash the app on mail failure
    console.error("📧 Mail send error:", err.message);
  }
};

const mailService = {
  sendOrderCreated: (user, order) =>
    sendMail({
      to: user.email,
      subject: "Siparişiniz Alındı — 3D Print Studio",
      html: templates.orderCreated(user, order),
    }),

  sendOrderApproved: (user, order) =>
    sendMail({
      to: user.email,
      subject: "Siparişiniz Onaylandı — 3D Print Studio",
      html: templates.orderApproved(user, order),
    }),

  sendOrderRejected: (user, order) =>
    sendMail({
      to: user.email,
      subject: "Sipariş Durumu Güncellendi — 3D Print Studio",
      html: templates.orderRejected(user, order),
    }),

  sendOrderCompleted: (user, order) =>
    sendMail({
      to: user.email,
      subject: "Siparişiniz Tamamlandı — 3D Print Studio",
      html: templates.orderCompleted(user, order),
    }),

  sendDeliveryStatusChanged: (user, order) =>
    sendMail({
      to: user.email,
      subject: "Teslimat Durumunuz Güncellendi — 3D Print Studio",
      html: templates.deliveryStatusChanged(user, order),
    }),

  sendForgotPassword: (user, resetUrl) =>
    sendMail({
      to: user.email,
      subject: "Şifre Sıfırlama — 3D Print Studio",
      html: templates.forgotPassword(user, resetUrl),
    }),

  sendPasswordResetSuccess: (user) =>
    sendMail({
      to: user.email,
      subject: "Şifreniz Değiştirildi — 3D Print Studio",
      html: templates.passwordResetSuccess(user),
    }),
};

module.exports = mailService;
