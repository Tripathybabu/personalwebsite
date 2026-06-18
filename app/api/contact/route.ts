import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const emailSent = await sendEmail(name, email, message);
    const whatsappSent = await sendWhatsApp(name, email, message);

    if (!emailSent && !whatsappSent) {
      return NextResponse.json({ error: 'Failed to send notifications' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Contact API error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

async function sendEmail(name: string, email: string, message: string): Promise<boolean> {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      to: process.env.NOTIFY_EMAIL ?? 'mrtmanas74@gmail.com',
      replyTo: email,
      subject: `New message from ${name} — Portfolio`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0a0a0f;color:#e2e8f0;padding:32px;border-radius:12px;border:1px solid #312e81">
          <h2 style="color:#818cf8;margin-top:0">New Portfolio Message</h2>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:8px 0;color:#94a3b8;width:80px">Name</td><td style="padding:8px 0;color:#f1f5f9;font-weight:600">${name}</td></tr>
            <tr><td style="padding:8px 0;color:#94a3b8">Email</td><td style="padding:8px 0"><a href="mailto:${email}" style="color:#818cf8">${email}</a></td></tr>
          </table>
          <hr style="border:none;border-top:1px solid #1e1b4b;margin:20px 0"/>
          <p style="color:#94a3b8;margin-bottom:8px;font-size:13px">Message</p>
          <p style="background:#12121f;border-left:3px solid #6366f1;padding:16px;border-radius:8px;margin:0;white-space:pre-wrap">${message}</p>
          <p style="color:#4b5563;font-size:12px;margin-top:24px;margin-bottom:0">Sent via your portfolio contact form</p>
        </div>
      `,
    });

    return true;
  } catch (err) {
    console.error('Email send failed:', err);
    return false;
  }
}

async function sendWhatsApp(name: string, email: string, message: string): Promise<boolean> {
  try {
    const apiKey = process.env.CALLMEBOT_API_KEY;
    const phone = process.env.WHATSAPP_PHONE ?? '917327062131';

    if (!apiKey) {
      console.warn('CALLMEBOT_API_KEY not set, skipping WhatsApp');
      return false;
    }

    const text = encodeURIComponent(
      `📩 New Portfolio Message!\n\n👤 ${name}\n📧 ${email}\n\n💬 ${message.slice(0, 300)}${message.length > 300 ? '...' : ''}`
    );

    const res = await fetch(
      `https://api.callmebot.com/whatsapp.php?phone=${phone}&text=${text}&apikey=${apiKey}`
    );

    return res.ok;
  } catch (err) {
    console.error('WhatsApp send failed:', err);
    return false;
  }
}
