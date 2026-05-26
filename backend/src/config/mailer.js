const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT, 10),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const verifyMailConnection = async () => {
  try {
    await transporter.verify();
    console.log("✅ Mail server connected");
  } catch (err) {
    console.error("❌ Mail server connection failed:", err.message);
  }
};

module.exports = { transporter, verifyMailConnection };
