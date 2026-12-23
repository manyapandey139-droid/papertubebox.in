import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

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

const VC_DB_PATH = path.join(process.cwd(), 'data', 'live-videocalls.json');

async function readBookings(): Promise<VideoCallBooking[]> {
  try {
    const raw = await fs.readFile(VC_DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeBookings(list: VideoCallBooking[]): Promise<void> {
  try {
    await fs.writeFile(VC_DB_PATH, JSON.stringify(list, null, 2), 'utf-8');
  } catch {
    // Gracefully ignore on read-only serverless filesystems
  }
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
