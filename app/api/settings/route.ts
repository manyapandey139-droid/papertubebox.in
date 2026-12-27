import { NextRequest, NextResponse } from 'next/server';
import settingsSeed from '@/data/settings-seed.json';
import { readJsonStore, writeJsonStore, writeTrackedSeedFile } from '@/lib/serverStore';

const SETTINGS_KV_KEY = 'ptb:live-settings';
const SETTINGS_FILE = 'live-settings.json';
const SEED_FILE = 'settings-seed.json';

export interface StoreSettings {
  minOrderQuantity: number;
  categories: string[];
  categoriesUpdatedAt: number;
  updatedAt: number;
  hasPersisted?: boolean;
}

const DEFAULT_SETTINGS: StoreSettings = {
  minOrderQuantity: Math.max(1, Number((settingsSeed as any)?.minOrderQuantity ?? 500) || 500),
  categories: Array.isArray((settingsSeed as any)?.categories)
    ? (settingsSeed as any).categories
    : [],
  categoriesUpdatedAt: 0,
  updatedAt: 0,
  hasPersisted: false,
};

async function readSettings(): Promise<StoreSettings> {
  const parsed = await readJsonStore<any>(SETTINGS_KV_KEY, SETTINGS_FILE);
  if (!parsed) return DEFAULT_SETTINGS;
  return {
    minOrderQuantity: Math.max(
      1,
      Number(parsed?.minOrderQuantity ?? DEFAULT_SETTINGS.minOrderQuantity) || 500
    ),
    categories: Array.isArray(parsed?.categories)
      ? parsed.categories.filter((c: unknown) => typeof c === 'string' && c.trim())
      : DEFAULT_SETTINGS.categories,
    categoriesUpdatedAt: Number(parsed?.categoriesUpdatedAt || 0),
    updatedAt: Number(parsed?.updatedAt || Date.now()),
    hasPersisted: true,
  };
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

    const [{ savedDisk, savedRedis }, { savedSeedDisk, savedGitHub }] = await Promise.all([
      writeJsonStore(SETTINGS_KV_KEY, SETTINGS_FILE, {
        minOrderQuantity: next.minOrderQuantity,
        categories: next.categories,
        categoriesUpdatedAt: next.categoriesUpdatedAt,
        updatedAt: next.updatedAt,
      }),
      writeTrackedSeedFile(
        SEED_FILE,
        {
          minOrderQuantity: next.minOrderQuantity,
          categories: next.categories,
        },
        `chore(admin): sync MOQ (${next.minOrderQuantity}) & ${next.categories.length} categories`
      ),
    ]);

    return NextResponse.json({
      ok: true,
      savedToCode: savedSeedDisk || savedGitHub,
      savedPersisted: savedDisk || savedRedis,
      ...next,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update settings' }, { status: 500 });
  }
}
