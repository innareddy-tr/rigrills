import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

async function sendWithRetry(mailOptions, attempts = 3) {
  for (let i = 0; i < attempts; i++) {
    try {
      await transporter.sendMail(mailOptions);
      return true;
    } catch (err) {
      const isLast = i === attempts - 1;
      if (isLast) {
        throw err;
      }
      // small backoff before retrying
      await new Promise((res) => setTimeout(res, 800));
    }
  }
  return false;
}

export async function POST(req) {
  try {
    const { name = "", phone = "", city = "", message = "" } = await req.json();

    if (!name.trim() || !phone.trim()) {
      return NextResponse.json(
        { error: "Name and phone are required" },
        { status: 400 }
      );
    }

    if (!process.env.ADMIN_EMAIL || !process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      console.error("Email environment variables are missing");
      return NextResponse.json(
        { error: "Email configuration is missing" },
        { status: 500 }
      );
    }

    const subject = `New Contact Request - ${name || "Visitor"}`;
    const plainText = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      city ? `City: ${city}` : null,
      "",
      "Message:",
      message || "(No message provided)",
    ]
      .filter(Boolean)
      .join("\n");

    const mailOptions = {
      from: `"RIG Website" <${process.env.GMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject,
      text: plainText,
    };

    // Fire-and-forget send with retries; respond immediately
    sendWithRetry(mailOptions).catch((err) =>
      console.error("Contact form send failed:", err)
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}


