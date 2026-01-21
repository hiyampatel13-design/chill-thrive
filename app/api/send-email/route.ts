import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs"; // ✅ REQUIRED

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { to, subject, name, service, date, time } = body;

    if (!to) {
      return NextResponse.json(
        { error: "No recipient email provided" },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER!,
        pass: process.env.EMAIL_PASS!,
      },
    });

    await transporter.sendMail({
      from: `"Chill Thrive" <${process.env.EMAIL_USER}>`,
      to,
      subject: subject || "Booking Confirmed! 🎉",
      html: `
        <div style="font-family: Arial; padding: 20px">
          <h2>Booking Confirmed ❄️</h2>
          <p>Hi <strong>${name}</strong>,</p>
          <p><strong>Service:</strong> ${service}</p>
          <p><strong>Date:</strong> ${date}</p>
          <p><strong>Time:</strong> ${time}</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Email Error:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
