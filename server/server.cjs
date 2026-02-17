const express = require("express");
const cors = require("cors");
require("dotenv").config();
const twilio = require("twilio");

const app = express();

/* ---------- middleware ---------- */

app.use(cors());
app.use(express.json());

/* ---------- startup checks ---------- */

if (!process.env.TWILIO_SID || !process.env.TWILIO_TOKEN || !process.env.TWILIO_FROM) {
  console.error("❌ Missing Twilio environment variables");
}

/* ---------- twilio client ---------- */

const client = twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_TOKEN
);

/* ---------- health route ---------- */

app.get("/", (req, res) => {
  res.send("SMS server is running ✅");
});

/* ---------- sms endpoint ---------- */

app.post("/send-sms", async (req, res) => {
  try {
    const { to, message } = req.body;

    if (!to || !message) {
      return res.status(400).json({
        ok: false,
        error: "Missing to or message"
      });
    }

    const resp = await client.messages.create({
      body: message,
      from: process.env.TWILIO_FROM,
      to: to
    });

    console.log("SMS sent:", resp.sid);

    res.json({
      ok: true,
      sid: resp.sid
    });

  } catch (err) {
    console.error("SMS error:", err.message);

    res.status(500).json({
      ok: false,
      error: err.message
    });
  }
});

/* ---------- start server ---------- */

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log("🚀 SMS server running on port", PORT);
});
