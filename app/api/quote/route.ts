import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, company, phone, email, interest, message } = body;
    if (!name || !phone || !email) return NextResponse.json({ error: 'Please provide your name, phone number and email.' }, { status: 400 });
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.QUOTE_TO_EMAIL;
    const from = process.env.QUOTE_FROM_EMAIL || 'Deeksha Enterprises <onboarding@resend.dev>';
    if (!apiKey || !to) return NextResponse.json({ error: 'Enquiry email is not configured yet. Please contact the website administrator.' }, { status: 503 });
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Website enquiry: ${interest || 'Fabric enquiry'} — ${name}`, text: `New enquiry from the Deeksha Enterprises website\n\nName: ${name}\nCompany: ${company || 'Not provided'}\nPhone: ${phone}\nEmail: ${email}\nInterest: ${interest || 'Not specified'}\n\nMessage:\n${message || 'No message provided'}` }),
    });
    if (!response.ok) return NextResponse.json({ error: 'We could not send your enquiry. Please try again later.' }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request. Please try again.' }, { status: 400 });
  }
}
