import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const SETTINGS_DB_PATH = path.join(process.cwd(), 'data', 'live-settings.json');

export interface StoreSettings {
  minOrderQuantity: number;
  updatedAt: number;
  hasPersisted?: boolean;
}

const DEFAULT_SETTINGS: StoreSettings = {
  minOrderQuantity: 500,
  updatedAt: 0,
  hasPersisted: false,
};

async function readSettings(): Promise<StoreSettings> {
  try {
    const raw = await fs.readFile(SETTINGS_DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return {
      minOrderQuantity: Math.max(1, Number(parsed?.minOrderQuantity ?? 500) || 500),
      updatedAt: Number(parsed?.updatedAt || Date.now()),
      hasPersisted: true,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

async function writeSettings(settings: StoreSettings): Promise<void> {
  try {
    await fs.writeFile(
      SETTINGS_DB_PATH,
      JSON.stringify(
        {
          minOrderQuantity: settings.minOrderQuantity,
          updatedAt: settings.updatedAt,
        },
        null,
        2
      ),
      'utf-8'
    );
  } catch {
    // Gracefully ignore on read-only serverless filesystems
  }
}

export async function GET() {
  const settings = await readSettings();
  return NextResponse.json(settings);
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const minOrderQuantity = Math.max(1, Number(body?.minOrderQuantity ?? 500) || 500);
    const updatedAt = Number(body?.updatedAt || Date.now());
    const next: StoreSettings = { minOrderQuantity, updatedAt, hasPersisted: true };
    await writeSettings(next);
    return NextResponse.json({ ok: true, ...next });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update settings' }, { status: 500 });
  }
}
