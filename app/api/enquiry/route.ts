import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const { name, mobile, email, product, message } = await req.json();
    if (!name || !mobile) {
      return NextResponse.json({ ok: false, message: 'Name and mobile are required.' }, { status: 400 });
    }
    const refNo = 'KT-ENQ-' + String(Date.now()).slice(-6);
    const user = process.env.GMAIL_USER || 'kailashatech01@gmail.com';
    const pass = process.env.GMAIL_APP_PASSWORD || '';

    if (pass) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: { user, pass }
      });
      await transporter.sendMail({
        from: `KailashaTech Website <${user}>`,
        to: 'kailashatech01@gmail.com',
        cc: 'gaurav6152@gmail.com',
        subject: `[${refNo}] New Website Enquiry — ${product || 'KailashaTech'}`,
        html: `
          <h3>New KailashaTech Enquiry (${refNo})</h3>
          <p><strong>Name:</strong> ${String(name)}</p>
          <p><strong>Mobile:</strong> ${String(mobile)}</p>
          <p><strong>Email:</strong> ${String(email || 'Not provided')}</p>
          <p><strong>Product:</strong> ${String(product || 'General')}</p>
          <p><strong>Message:</strong> ${String(message || '—')}</p>
        `
      });
    }

    return NextResponse.json({
      ok: true,
      refNo,
      message: `Request sent! Reference No: ${refNo}. You will be contacted shortly.`
    });
  } catch (err) {
    return NextResponse.json({ ok: false, message: 'Could not send enquiry right now.' }, { status: 500 });
  }
}
