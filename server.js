const express = require("express");
const nodemailer = require("nodemailer");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const YOUR_EMAIL = "your_email@example.com";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.YOUR_EMAIL,
    pass: process.env.YOUR_APP_PASSWORD,
  },
});

app.post("/api/message", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    await transporter.sendMail({
      from: `"Contact Form" <${YOUR_EMAIL}>`,
      to: YOUR_EMAIL,
      subject: `New message from ${name}`,
      text: `From: ${name}\nEmail: ${email}\n\n${message}`,
    });

    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: "Email failed" });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
