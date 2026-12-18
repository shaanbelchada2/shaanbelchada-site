import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getOverrides, saveOverrides, type Overrides } from '@/lib/cms';
import { runSeoRefreshAndAudit } from '@/lib/seo';

/**
 * Save team content, theme, layout, SEO settings, and release edits.
 * Auth enforced by middleware. Merges over current snapshot, persists
 * to Vercel Blob or .local-cms.json, revalidates routes, and updates SEO audit.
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
    theme: body.theme ? { ...current.theme, ...body.theme } : current.theme,
    heroMotion: body.heroMotion ? { ...current.heroMotion, ...body.heroMotion } : current.heroMotion,
    layout: body.layout ? { ...current.layout, ...body.layout } : current.layout,
    text: body.text ? { ...current.text, ...body.text } : current.text,
    images: body.images ? { ...current.images, ...body.images } : current.images,
    imageFrames: body.imageFrames ? { ...current.imageFrames, ...body.imageFrames } : current.imageFrames,
    releases: Array.isArray(body.releases) ? body.releases : current.releases,
    photoCategories: Array.isArray(body.photoCategories) ? body.photoCategories : current.photoCategories,
    reels: Array.isArray(body.reels)
      ? body.reels.map((r) => String(r).trim()).filter(Boolean).slice(0, 6)
      : current.reels,
    contact: body.contact ? { ...current.contact, ...body.contact } : current.contact,
    links: body.links ? { ...current.links, ...body.links } : current.links,
    seo: body.seo ? { ...current.seo, ...body.seo } : current.seo,
    updatedAt: new Date().toISOString(),
  };

  await saveOverrides(next);

  revalidatePath('/', 'layout');
  revalidatePath('/');
  revalidatePath('/photos');
  revalidatePath('/press-kit');
  revalidatePath('/sitemap.xml');
  revalidatePath('/admin');

  const seoSnapshot = await runSeoRefreshAndAudit('cms-save');

  return NextResponse.json({ ok: true, updatedAt: next.updatedAt, seo: seoSnapshot });
}
