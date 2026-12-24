import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const SETTINGS_DB_PATH = path.join(process.cwd(), 'data', 'live-settings.json');

export interface StoreSettings {
  minOrderQuantity: number;
  categories: string[];
  categoriesUpdatedAt: number;
  updatedAt: number;
  hasPersisted?: boolean;
}

const DEFAULT_SETTINGS: StoreSettings = {
  minOrderQuantity: 500,
  categories: [],
  categoriesUpdatedAt: 0,
  updatedAt: 0,
  hasPersisted: false,
};

async function readSettings(): Promise<StoreSettings> {
  try {
    const raw = await fs.readFile(SETTINGS_DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return {
      minOrderQuantity: Math.max(1, Number(parsed?.minOrderQuantity ?? 500) || 500),
      categories: Array.isArray(parsed?.categories)
        ? parsed.categories.filter((c: unknown) => typeof c === 'string' && c.trim())
        : [],
      categoriesUpdatedAt: Number(parsed?.categoriesUpdatedAt || 0),
      updatedAt: Number(parsed?.updatedAt || Date.now()),
      hasPersisted: true,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

async function writeSettings(settings: StoreSettings): Promise<void> {
  try {
    await fs.mkdir(path.dirname(SETTINGS_DB_PATH), { recursive: true });
    await fs.writeFile(
      SETTINGS_DB_PATH,
      JSON.stringify(
        {
          minOrderQuantity: settings.minOrderQuantity,
          categories: settings.categories,
          categoriesUpdatedAt: settings.categoriesUpdatedAt,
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
    const current = await readSettings();

    const minOrderQuantity =
      body?.minOrderQuantity !== undefined
        ? Math.max(1, Number(body.minOrderQuantity) || 500)
        : current.minOrderQuantity;

    const categories: string[] = Array.isArray(body?.categories)
      ? Array.from(
          new Set<string>(
            (body.categories as unknown[])
              .filter((c): c is string => typeof c === 'string' && c.trim().length > 0)
              .map((c) => c.trim())
          )
        )
      : current.categories;

    const categoriesUpdatedAt = Array.isArray(body?.categories)
      ? Number(body?.categoriesUpdatedAt || Date.now())
      : current.categoriesUpdatedAt;

    const updatedAt =
      body?.minOrderQuantity !== undefined
        ? Number(body?.updatedAt || Date.now())
        : current.updatedAt;

    const next: StoreSettings = {
      minOrderQuantity,
      categories,
      categoriesUpdatedAt,
      updatedAt,
      hasPersisted: true,
    };
    await writeSettings(next);
    return NextResponse.json({ ok: true, ...next });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update settings' }, { status: 500 });
  }
}
