import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getSeoStatus, runSeoRefreshAndAudit } from '@/lib/seo';

export const dynamic = 'force-dynamic';

/** Read latest SEO health score, audit checks, and periodic update history. */
export async function GET() {
  const snapshot = await getSeoStatus();
  return NextResponse.json(snapshot, {
    headers: { 'Cache-Control': 'no-store' },
  });
}

/** Trigger an immediate manual SEO refresh, live YouTube sync, audit & revalidation. */
export async function POST() {
  const snapshot = await runSeoRefreshAndAudit('manual');

  revalidatePath('/', 'layout');
  revalidatePath('/');
  revalidatePath('/photos');
  revalidatePath('/press-kit');
  revalidatePath('/sitemap.xml');
  revalidatePath('/admin');

  return NextResponse.json(snapshot, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
