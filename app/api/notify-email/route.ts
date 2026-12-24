import { NextRequest, NextResponse } from 'next/server';
import { sendWebsiteInquiryEmail } from '@/lib/sendNotificationEmail';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body?.name || '').trim();
    const phone = String(body?.phone || '').trim();
    const email = String(body?.email || '').trim();
    const message = String(body?.message || body?.requirement || '').trim();
    const subject = body?.subject ? String(body.subject).trim() : undefined;

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: 'Name, phone, and message are required.' },
        { status: 400 }
      );
    }

    const result = await sendWebsiteInquiryEmail({
      name,
      phone,
      email: email || undefined,
      subject,
      message,
    });

    return NextResponse.json({
      ok: true,
      emailSent: result.sent,
      provider: result.provider,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || 'Failed to send email inquiry.' },
      { status: 500 }
    );
  }
}
