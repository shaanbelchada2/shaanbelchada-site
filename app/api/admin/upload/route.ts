import { NextRequest, NextResponse } from 'next/server';
import { put } from '@vercel/blob';
import { revalidatePath } from 'next/cache';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { getOverrides, saveOverrides, IMAGE_SLOTS, type Overrides, type SiteImages } from '@/lib/cms';
import { runSeoRefreshAndAudit } from '@/lib/seo';

const MAX_BYTES = 8 * 1024 * 1024; // 8 MB
const TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

/** Upload a replacement image for a known slot (Vercel Blob in prod, public/uploads locally). */
export async function POST(req: NextRequest) {
  const form = await req.formData();
  const slot = String(form.get('slot') ?? '');
  const file = form.get('file');

  const isGallery = slot === 'gallery';
  if (!isGallery && !IMAGE_SLOTS.some((s) => s.key === slot)) {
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

  let url: string;
  const filename = `${slot}-${Date.now()}.${ext}`;
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    const dir = path.join(process.cwd(), 'public', 'uploads');
    await fs.mkdir(dir, { recursive: true });
    const buf = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(dir, filename), buf);
    url = `/uploads/${filename}`;
  } else {
    const blob = await put(`images/${filename}`, file, { access: 'public' });
    url = blob.url;
  }

  if (!isGallery) {
    const current = await getOverrides();
    const next: Overrides = {
      ...current,
      images: { ...current.images, [slot as keyof SiteImages]: url },
      updatedAt: new Date().toISOString(),
    };
    await saveOverrides(next);

    revalidatePath('/', 'layout');
    revalidatePath('/');
    revalidatePath('/photos');
    revalidatePath('/press-kit');
    revalidatePath('/sitemap.xml');
    revalidatePath('/admin');
    await runSeoRefreshAndAudit('cms-save');
  }

  return NextResponse.json({ ok: true, url });
}
