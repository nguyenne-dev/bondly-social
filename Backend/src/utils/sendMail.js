const nodemailer = require("nodemailer");
require("dotenv").config();

const sendMail = async (to, subject, htmlContent) => {
  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn("⚠️ Chưa cấu hình EMAIL_USER/EMAIL_PASS; bỏ qua gửi mail.");
      return false;
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false,
      },
      // Timeout ngắn để fallback ngay nếu môi trường deploy (Render/Cloud) chặn SMTP
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    });

    const mailOptions = {
      from: `"Bondly" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html: htmlContent,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("📩 Email sent:", info.response);
    return true;
  } catch (error) {
    console.error("❌ Send mail error:", error.message || error);
    return false;
  }
};

module.exports = sendMail;
