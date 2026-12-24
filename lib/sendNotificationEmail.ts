import nodemailer from 'nodemailer';
import { Order } from '@/data/initialOrders';

export const NOTIFICATION_EMAIL = 'Shamshadenterprisesmail@gmail.com';

interface InquiryPayload {
  name: string;
  phone: string;
  email?: string;
  subject?: string;
  message: string;
}

export interface EmailSendResult {
  sent: boolean;
  provider: 'smtp' | 'formsubmit' | 'none';
  error?: string;
}

function getSmtpTransporter() {
  const user = process.env.SMTP_USER || process.env.GMAIL_USER;
  const pass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return null;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE !== 'false',
    auth: { user, pass },
  });
}

function buildOrderHtml(order: Order): string {
  const itemsRows = order.items
    .map(
      (it) => `
      <tr>
        <td style="padding:8px;border-bottom:1px solid #e2e8f0;">
          <strong>${it.name}</strong><br/>
          <span style="color:#64748b;font-size:12px;">${it.size || ''}</span>
        </td>
        <td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;">${it.quantity}</td>
        <td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;">Rs. ${Number(
          it.unitPrice || 0
        ).toLocaleString('en-IN')}</td>
        <td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;"><strong>Rs. ${(
          Number(it.quantity || 0) * Number(it.unitPrice || 0)
        ).toLocaleString('en-IN')}</strong></td>
      </tr>`
    )
    .join('');

  return `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      <div style="background:#0f172a;color:#ffffff;padding:20px;">
        <div style="font-size:12px;color:#fbbf24;font-weight:bold;text-transform:uppercase;">New Website Order Notification</div>
        <h2 style="margin:6px 0 0;font-size:20px;">Order #${order.id} — Rs. ${Number(
    order.totalAmount || 0
  ).toLocaleString('en-IN')}</h2>
      </div>
      <div style="padding:20px;background:#ffffff;color:#0f172a;font-size:14px;line-height:1.5;">
        <p style="margin-top:0;"><strong>Payment:</strong> ${order.paymentStatus} (${order.paymentMethod})${
    order.razorpayPaymentId ? ` &bull; Payment ID: ${order.razorpayPaymentId}` : ''
  }</p>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:12px;margin-bottom:16px;">
          <div style="font-size:11px;color:#64748b;text-transform:uppercase;font-weight:bold;">Customer Details</div>
          <div><strong>Name:</strong> ${order.customerName}</div>
          <div><strong>Phone:</strong> ${order.countryCode || '+91'} ${order.phone}</div>
          ${order.email ? `<div><strong>Email:</strong> ${order.email}</div>` : ''}
          <div><strong>Address:</strong> ${order.address}, ${order.city}, ${order.state} - ${order.pincode}</div>
          ${order.gstin ? `<div><strong>Buyer GSTIN:</strong> ${order.gstin}</div>` : ''}
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead>
            <tr style="background:#f1f5f9;">
              <th style="padding:8px;text-align:left;">Product</th>
              <th style="padding:8px;text-align:right;">Qty</th>
              <th style="padding:8px;text-align:right;">Rate</th>
              <th style="padding:8px;text-align:right;">Total</th>
            </tr>
          </thead>
          <tbody>${itemsRows}</tbody>
        </table>
        <div style="margin-top:16px;padding:12px;background:#fffbeb;border:1px solid #fde68a;border-radius:8px;text-align:right;">
          <div>Total Pieces: <strong>${Number(order.totalPieces || 0).toLocaleString('en-IN')} Pcs</strong></div>
          <div>Subtotal: Rs. ${Number(order.subtotalAmount || 0).toLocaleString('en-IN')}</div>
          <div>GST (${order.gstRate || 18}%): Rs. ${Number(order.gstAmount || 0).toLocaleString('en-IN')}</div>
          <div style="font-size:16px;margin-top:4px;"><strong>Grand Total: Rs. ${Number(
            order.totalAmount || 0
          ).toLocaleString('en-IN')}</strong></div>
        </div>
      </div>
    </div>
  `;
}

function buildOrderText(order: Order): string {
  const itemsList = order.items
    .map(
      (it) =>
        `- ${it.name} (${it.size}) | Qty: ${it.quantity} x Rs. ${it.unitPrice} = Rs. ${(
          it.quantity * it.unitPrice
        ).toLocaleString('en-IN')}`
    )
    .join('\n');

  return [
    `NEW ORDER RECEIVED ON PAPERTUBEBOXES.IN`,
    `Order ID: #${order.id}`,
    `Date: ${order.createdAt}`,
    `Payment: ${order.paymentStatus} (${order.paymentMethod})`,
    order.razorpayPaymentId ? `Razorpay Payment ID: ${order.razorpayPaymentId}` : '',
    ``,
    `CUSTOMER DETAILS:`,
    `Name: ${order.customerName}`,
    `Phone: ${order.countryCode || '+91'} ${order.phone}`,
    order.email ? `Email: ${order.email}` : '',
    `Address: ${order.address}, ${order.city}, ${order.state} - ${order.pincode}`,
    order.gstin ? `Buyer GSTIN: ${order.gstin}` : '',
    ``,
    `ORDERED ITEMS:`,
    itemsList,
    ``,
    `Total Pieces: ${order.totalPieces}`,
    `Subtotal: Rs. ${order.subtotalAmount}`,
    `GST (${order.gstRate || 18}%): Rs. ${order.gstAmount}`,
    `GRAND TOTAL: Rs. ${order.totalAmount}`,
  ]
    .filter(Boolean)
    .join('\n');
}

async function sendViaFormSubmit(payload: Record<string, string>): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`https://formsubmit.co/ajax/${NOTIFICATION_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: 'https://papertubeboxes.in',
        Referer: 'https://papertubeboxes.in/',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timeout);
    return res.ok;
  } catch {
    return false;
  }
}

export async function sendOrderNotificationEmail(order: Order): Promise<EmailSendResult> {
  const subject = `New Order #${order.id} (Rs. ${Number(order.totalAmount || 0).toLocaleString(
    'en-IN'
  )}) - ${order.customerName}`;
  const textBody = buildOrderText(order);

  const transporter = getSmtpTransporter();
  if (transporter) {
    try {
      const fromUser = process.env.SMTP_USER || process.env.GMAIL_USER;
      await transporter.sendMail({
        from: `"Paper Tube Boxes Orders" <${fromUser}>`,
        to: NOTIFICATION_EMAIL,
        replyTo: order.email || undefined,
        subject,
        text: textBody,
        html: buildOrderHtml(order),
      });
      return { sent: true, provider: 'smtp' };
    } catch (err: any) {
      console.warn('SMTP order notification failed, falling back:', err?.message);
    }
  }

  const ok = await sendViaFormSubmit({
    _subject: subject,
    _template: 'table',
    _captcha: 'false',
    orderId: `#${order.id}`,
    customerName: order.customerName,
    phone: `${order.countryCode || '+91'} ${order.phone}`,
    customerEmail: order.email || 'Not provided',
    address: `${order.address}, ${order.city}, ${order.state} - ${order.pincode}`,
    totalPieces: String(order.totalPieces),
    grandTotal: `Rs. ${Number(order.totalAmount || 0).toLocaleString('en-IN')} (Incl. 18% GST)`,
    paymentStatus: `${order.paymentStatus} (${order.paymentMethod})`,
    orderSummary: textBody,
  });

  return ok ? { sent: true, provider: 'formsubmit' } : { sent: false, provider: 'none' };
}

export async function sendWebsiteInquiryEmail(inquiry: InquiryPayload): Promise<EmailSendResult> {
  const subject =
    inquiry.subject || `Website Inquiry from ${inquiry.name} (${inquiry.phone})`;
  const textBody = [
    `NEW WEBSITE EMAIL INQUIRY (papertubeboxes.in)`,
    `Name: ${inquiry.name}`,
    `Phone: ${inquiry.phone}`,
    `Email: ${inquiry.email || 'Not provided'}`,
    `Message:`,
    inquiry.message,
  ].join('\n');

  const transporter = getSmtpTransporter();
  if (transporter) {
    try {
      const fromUser = process.env.SMTP_USER || process.env.GMAIL_USER;
      await transporter.sendMail({
        from: `"Paper Tube Boxes Website" <${fromUser}>`,
        to: NOTIFICATION_EMAIL,
        replyTo: inquiry.email || undefined,
        subject,
        text: textBody,
      });
      return { sent: true, provider: 'smtp' };
    } catch (err: any) {
      console.warn('SMTP inquiry send failed, falling back:', err?.message);
    }
  }

  const ok = await sendViaFormSubmit({
    _subject: subject,
    _template: 'table',
    _captcha: 'false',
    name: inquiry.name,
    phone: inquiry.phone,
    email: inquiry.email || 'Not provided',
    message: inquiry.message,
  });

  return ok ? { sent: true, provider: 'formsubmit' } : { sent: false, provider: 'none' };
}
