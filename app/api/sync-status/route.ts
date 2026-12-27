import { NextResponse } from 'next/server';
import { getSyncCapabilities } from '@/lib/serverStore';

export async function GET() {
  return NextResponse.json(getSyncCapabilities());
}
