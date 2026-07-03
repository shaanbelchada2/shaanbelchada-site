import { NextRequest, NextResponse } from 'next/server';
import { put } from '@vercel/blob';
import { revalidatePath } from 'next/cache';
import { getOverrides, IMAGE_SLOTS, type Overrides, type SiteImages } from '@/lib/cms';

const MAX_BYTES = 8 * 1024 * 1024; // 8 MB
const TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

/** Upload a replacement image for a known slot; the new URL goes live immediately. */
export async function POST(req: NextRequest) {
  const form = await req.formData();
  const slot = String(form.get('slot') ?? '');
  const file = form.get('file');

  if (!IMAGE_SLOTS.some((s) => s.key === slot)) {
    return NextResponse.json({ error: 'unknown image slot' }, { status: 400 });
  }
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'no file' }, { status: 400 });
  }
  const ext = TYPES[file.type];
  if (!ext) {
    return NextResponse.json({ error: 'use a JPG, PNG or WebP image' }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: 'image too large (max 8 MB)' }, { status: 400 });
  }

  const blob = await put(`images/${slot}-${Date.now()}.${ext}`, file, { access: 'public' });

  const current = await getOverrides();
  const next: Overrides = {
    ...current,
    images: { ...current.images, [slot as keyof SiteImages]: blob.url },
    updatedAt: new Date().toISOString(),
  };
  await put(`content/overrides-${Date.now()}.json`, JSON.stringify(next, null, 2), {
    access: 'public',
    contentType: 'application/json',
  });

  revalidatePath('/');
  revalidatePath('/press-kit');

  return NextResponse.json({ ok: true, url: blob.url });
}
