import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Simple email validation
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Create transporter - uses environment variables
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json();

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: 'Message must be at least 10 characters' },
        { status: 400 }
      );
    }

    // Send email
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
      subject: `📧 New Portfolio Contact: ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>New Message from Your Portfolio</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <hr style="margin: 20px 0;" />
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${message}</p>
          <hr style="margin: 20px 0;" />
          <p style="color: #666; font-size: 12px;">
            This message was sent from your portfolio website.
          </p>
        </div>
      `,
      replyTo: email,
    };

    await transporter.sendMail(mailOptions);

    // Also send confirmation to user
    const confirmationEmail = {
      from: process.env.SMTP_USER,
      to: email,
      subject: ' We received your message',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>Thank you, ${name}!</h2>
          <p>We've received your message and will get back to you as soon as possible.</p>
          <hr style="margin: 20px 0;" />
          <p><strong>Your message:</strong></p>
          <p style="white-space: pre-wrap; color: #666;">${message}</p>
          <hr style="margin: 20px 0;" />
          <p style="color: #999; font-size: 12px;">
            Best regards,<br />
            Sam chanseyhak
          </p>
        </div>
      `,
    };

    await transporter.sendMail(confirmationEmail);

    return NextResponse.json(
      { success: true, message: 'Email sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Email error:', error);
    return NextResponse.json(
      { error: 'Failed to send email. Please try again later.' },
      { status: 500 }
    );
  }
}
