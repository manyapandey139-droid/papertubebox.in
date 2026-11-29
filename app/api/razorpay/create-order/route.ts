import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { amount, receipt, notes } = await req.json();

    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_live_TniNbd9ZrWTk6u';
    const keySecret = process.env.RAZORPAY_KEY_SECRET || 'F7kEEKgxepU0N1liyPIDSGX7';

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: 'Invalid order amount' }, { status: 400 });
    }

    // Amount in paise
    const amountInPaise = Math.round(Number(amount) * 100);

    const authHeader = 'Basic ' + Buffer.from(`${keyId}:${keySecret}`).toString('base64');

    const res = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authHeader,
      },
      body: JSON.stringify({
        amount: amountInPaise,
        currency: 'INR',
        receipt: receipt || `rcpt_${Date.now()}`,
        notes: notes || {
          company: 'Shamshad Enterprises & Co.',
        },
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error('Razorpay order creation error:', data);
      return NextResponse.json(
        { error: data.error?.description || 'Failed to create Razorpay order', details: data },
        { status: res.status }
      );
    }

    return NextResponse.json({
      orderId: data.id,
      amount: data.amount,
      currency: data.currency,
      keyId,
    });
  } catch (err: any) {
    console.error('Razorpay API exception:', err);
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 });
  }
}
