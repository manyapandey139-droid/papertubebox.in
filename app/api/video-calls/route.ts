import { NextRequest, NextResponse } from 'next/server';
import { readJsonStore, writeJsonStore } from '@/lib/serverStore';

export interface VideoCallBooking {
  id: string;
  createdAt: string;
  customerName: string;
  countryCode: string;
  phone: string;
  productName: string;
  preferredDate: string;
  timeSlot: string;
  platform: 'WhatsApp Video Call' | 'Google Meet' | 'Zoom';
  notes?: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
}

const VC_KV_KEY = 'ptb:live-videocalls';
const VC_FILE = 'live-videocalls.json';

async function readBookings(): Promise<VideoCallBooking[]> {
  const parsed = await readJsonStore<VideoCallBooking[]>(VC_KV_KEY, VC_FILE);
  return Array.isArray(parsed) ? parsed : [];
}

async function writeBookings(list: VideoCallBooking[]): Promise<void> {
  await writeJsonStore(VC_KV_KEY, VC_FILE, list);
}

export async function GET() {
  const bookings = await readBookings();
  return NextResponse.json({ bookings });
}

export async function POST(req: NextRequest) {
  try {
    const incoming: VideoCallBooking = await req.json();
    if (!incoming || !incoming.customerName || !incoming.phone) {
      return NextResponse.json({ error: 'Customer name and phone required' }, { status: 400 });
    }
    const existing = await readBookings();
    const updated = [incoming, ...existing.filter((b) => b.id !== incoming.id)];
    await writeBookings(updated);
    return NextResponse.json({ ok: true, booking: incoming });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to save booking' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, status } = await req.json();
    if (!id || !status) {
      return NextResponse.json({ error: 'id and status required' }, { status: 400 });
    }
    const existing = await readBookings();
    const updated = existing.map((b) => (b.id === id ? { ...b, status } : b));
    await writeBookings(updated);
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update status' }, { status: 500 });
  }
}
