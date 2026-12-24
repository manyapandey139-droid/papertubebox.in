import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { Order } from '@/data/initialOrders';
import { sendOrderNotificationEmail } from '@/lib/sendNotificationEmail';

const ORDERS_DB_PATH = path.join(process.cwd(), 'data', 'live-orders.json');

async function readLocalOrders(): Promise<Order[]> {
  try {
    const raw = await fs.readFile(ORDERS_DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocalOrders(orders: Order[]): Promise<void> {
  try {
    await fs.writeFile(ORDERS_DB_PATH, JSON.stringify(orders, null, 2), 'utf-8');
  } catch {
    // Gracefully ignore on read-only serverless environments (e.g. Vercel)
  }
}

function formatUnixTimestamp(unixSec: number): string {
  const d = new Date(unixSec * 1000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(
    d.getMinutes()
  )}`;
}

async function fetchRazorpayOrders(includeAllAccountPayments = false): Promise<Order[]> {
  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_live_TniNbd9ZrWTk6u';
  const keySecret = process.env.RAZORPAY_KEY_SECRET || 'F7kEEKgxepU0N1liyPIDSGX7';
  const authHeader = 'Basic ' + Buffer.from(`${keyId}:${keySecret}`).toString('base64');

  try {
    const res = await fetch('https://api.razorpay.com/v1/payments?count=50', {
      headers: { Authorization: authHeader },
      cache: 'no-store',
    });

    if (!res.ok) return [];
    const data = await res.json();
    const payments: any[] = Array.isArray(data?.items) ? data.items : [];

    const mapped: Order[] = [];

    for (const p of payments) {
      // Only include captured/authorized payments as real completed orders
      if (p.status !== 'captured' && p.status !== 'authorized') continue;

      const notes = (p.notes && typeof p.notes === 'object' ? p.notes : {}) as Record<string, string>;
      const companyStr = String(notes.company || '').toLowerCase();
      const orderIdNote = String(notes.orderId || '').trim();

      const isWebsiteOrder =
        companyStr.includes('paper tube') ||
        companyStr.includes('shamshad') ||
        orderIdNote.startsWith('STE-') ||
        orderIdNote.startsWith('PTB-');

      if (!includeAllAccountPayments && !isWebsiteOrder) {
        continue;
      }

      const amountInr = Math.round(Number(p.amount || 0) / 100);
      const parsedSubtotal = Number(notes.subtotal || 0);
      const parsedGst = Number(notes.gst || 0);
      const subtotalAmount =
        parsedSubtotal > 0 ? parsedSubtotal : Math.round(amountInr / 1.18);
      const gstAmount =
        parsedGst > 0 ? parsedGst : Math.max(0, amountInr - subtotalAmount);

      const rawPhone = String(notes.phone || notes.customer_phone || p.contact || '').trim();
      const spaceIdx = rawPhone.indexOf(' ');
      const countryCode =
        rawPhone.startsWith('+') && spaceIdx > 0
          ? rawPhone.slice(0, spaceIdx)
          : rawPhone.startsWith('+') && !rawPhone.startsWith('+91')
          ? rawPhone.slice(0, 4)
          : '+91';
      const cleanPhone = rawPhone.replace(/^\+\d+\s*/, '');
      const parsedPieces = Number(notes.pieces || 500) || 500;
      const detectedRegion = countryCode === '+91' ? 'india' : 'export';

      const itemsSummary = notes.itemsSummary || `Custom Paper Tube Packaging (${parsedPieces} Pcs)`;

      mapped.push({
        id: orderIdNote || `RZP-${String(p.id).slice(-6).toUpperCase()}`,
        createdAt: formatUnixTimestamp(Number(p.created_at || Date.now() / 1000)),
        customerName: String(notes.customer || notes.customer_name || 'Online Customer').trim(),
        countryCode,
        phone: cleanPhone || 'Not provided',
        pricingRegion: notes.region === 'export' || detectedRegion === 'export' ? 'export' : 'india',
        email:
          notes.email ||
          (p.email && p.email !== 'void@razorpay.com' ? String(p.email) : undefined),
        address: String(notes.address || 'Provided via Razorpay Checkout'),
        city: String(notes.city || 'India'),
        state: String(notes.state || 'Uttar Pradesh'),
        pincode: String(notes.pincode || '—'),
        gstin: notes.gstin ? String(notes.gstin) : undefined,
        items: [
          {
            name: itemsSummary,
            size: notes.size || 'Standard Box Lot',
            quantity: parsedPieces,
            unitPrice: Number((subtotalAmount / Math.max(1, parsedPieces)).toFixed(2)),
          },
        ],
        totalPieces: parsedPieces,
        subtotalAmount,
        gstRate: 18,
        gstAmount,
        totalAmount: amountInr,
        paymentMethod: 'Razorpay',
        paymentStatus: 'Paid',
        razorpayPaymentId: String(p.id),
        razorpayOrderId: p.order_id ? String(p.order_id) : undefined,
        orderStatus: 'New Order',
      });
    }

    return mapped;
  } catch (err) {
    console.warn('Razorpay orders sync skipped:', err);
    return [];
  }
}

export async function GET(req: NextRequest) {
  const includeAll = req.nextUrl.searchParams.get('includeAll') === '1';

  const [localOrders, razorpayOrders] = await Promise.all([
    readLocalOrders(),
    fetchRazorpayOrders(includeAll),
  ]);

  // Merge: localOrders take priority for status/bilty edits & detailed line items; add any missing Razorpay orders
  const merged = [...localOrders];
  for (const rzpOrder of razorpayOrders) {
    const exists = merged.some(
      (o) =>
        o.id === rzpOrder.id ||
        (rzpOrder.razorpayPaymentId && o.razorpayPaymentId === rzpOrder.razorpayPaymentId)
    );
    if (!exists) {
      merged.push(rzpOrder);
    }
  }

  merged.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));

  return NextResponse.json({
    orders: merged,
    razorpaySyncedCount: razorpayOrders.length,
  });
}

export async function POST(req: NextRequest) {
  try {
    const incoming: Order = await req.json();
    if (!incoming || !incoming.id) {
      return NextResponse.json({ error: 'Invalid order payload' }, { status: 400 });
    }

    const existing = await readLocalOrders();
    const alreadyExists = existing.some((o) => o.id === incoming.id);
    const filtered = existing.filter((o) => o.id !== incoming.id);
    const updated = [incoming, ...filtered];
    await writeLocalOrders(updated);

    let emailResult = { sent: false, provider: 'none' };
    if (!alreadyExists) {
      try {
        emailResult = await sendOrderNotificationEmail(incoming);
      } catch (emailErr) {
        console.warn('Order email notification failed:', emailErr);
      }
    }

    return NextResponse.json({ ok: true, order: incoming, emailNotification: emailResult });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to save order' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, updates } = await req.json();
    if (!id || !updates) {
      return NextResponse.json({ error: 'Order id and updates required' }, { status: 400 });
    }

    const existing = await readLocalOrders();
    const found = existing.some((o) => o.id === id);
    let updated: Order[];

    if (found) {
      updated = existing.map((o) => (o.id === id ? { ...o, ...updates } : o));
    } else if (updates.fullOrder) {
      updated = [{ ...updates.fullOrder, ...updates }, ...existing];
    } else {
      updated = existing;
    }

    await writeLocalOrders(updated);
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update order' }, { status: 500 });
  }
}
