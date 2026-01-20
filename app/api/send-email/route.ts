import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { to, subject, name, service, date, time } = body;

    // 🛑 DEBUGGING: Check if email is actually arriving
    console.log("Attempting to send email to:", to);

    if (!to) {
      return NextResponse.json({ error: "No recipient email provided" }, { status: 400 });
    }

    // 1. Setup Gmail Login
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
<<<<<<< HEAD
        user: process.env.EMAIL_USER, 
        pass: process.env.EMAIL_PASS, 
=======
        user: 'chill.thrive.bookingss.99@gmail.com', 
        pass: 'shfv sfey cizp vhgz', 
>>>>>>> richa-changes
      },
    });

    // 2. Configure the Email
    const mailOptions = {
      from: 'Chill Thrive <chill.thrive.bookingss.99@gmail.com>',
      to: to, // This is the customer's email
      subject: subject || "Booking Confirmed! 🎉",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #ddd; border-radius: 10px; max-width: 500px;">
          <h2 style="color: #0044cc;">Booking Confirmed! ❄️</h2>
          <p>Hi <strong>${name}</strong>,</p>
          <p>Your session at Chill Thrive has been successfully booked.</p>
          
          <div style="background: #f4f6f8; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 5px 0;"><strong>Service:</strong> ${service}</p>
            <p style="margin: 5px 0;"><strong>Date:</strong> ${date}</p>
            <p style="margin: 5px 0;"><strong>Time:</strong> ${time}</p>
          </div>

          <p>Please arrive 10 minutes early.</p>
          <p style="color: #666; font-size: 12px; margin-top: 30px;">
            Best regards,<br/>The Chill Thrive Team
          </p>
        </div>
      `,
    };

    // 3. Send It
    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully!");

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Email Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}