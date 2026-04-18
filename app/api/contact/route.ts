import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message } = await request.json();
    const resendApiKey = process.env.RESEND_API_KEY;

    if (!resendApiKey) {
      throw new Error('RESEND_API_KEY is missing in environment variables.');
    }

    if (resendApiKey.includes('<paste_your_resend_api_key_here>')) {
      throw new Error('RESEND_API_KEY is still using the placeholder value in .env.local.');
    }

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required.' },
        { status: 400 }
      );
    }

    const resend = new Resend(resendApiKey);

    const { error } = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'naveenthanniru2107@gmail.com',
      subject: `Contact Form: ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    if (error) {
      throw new Error(error.message || 'Resend failed to send the email.');
    }
    
    return NextResponse.json({
      success: true,
      message: 'Message sent successfully.',
    });
  } catch (error) {
    console.error('Email error:', error);

    const message =
      error instanceof Error ? error.message : 'Failed to send message';

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
