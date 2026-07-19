import { NextRequest, NextResponse } from 'next/server';
import { put } from '@vercel/blob';
import { revalidatePath } from 'next/cache';
import { getOverrides, type Overrides } from '@/lib/cms';

/**
 * Save team content edits. Auth enforced by middleware (and re-checked there
 * for /api/admin/*). Body: a partial Overrides object; merged over the
 * current snapshot and written as a new versioned blob.
 */
export async function POST(req: NextRequest) {
  let body: Overrides;
  try {
    body = (await req.json()) as Overrides;
  } catch {
    return NextResponse.json({ error: 'invalid JSON' }, { status: 400 });
  }

  const current = await getOverrides();
  const next: Overrides = {
    text: { ...current.text, ...body.text },
    images: { ...current.images, ...body.images },
    reels: Array.isArray(body.reels) ? body.reels.map((r) => String(r).trim()).filter(Boolean).slice(0, 6) : current.reels,
    contact: { ...current.contact, ...body.contact },
    links: { ...current.links, ...body.links },
    updatedAt: new Date().toISOString(),
  };

  await put(`content/overrides-${Date.now()}.json`, JSON.stringify(next, null, 2), {
    access: 'public',
    contentType: 'application/json',
  });

  revalidatePath('/');
  revalidatePath('/press-kit');

  return NextResponse.json({ ok: true, updatedAt: next.updatedAt });
}
