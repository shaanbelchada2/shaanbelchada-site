import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getContent } from '@/lib/cms';
import { getInternalSeoSecret, readSavedSeoStatus, runSeoRefreshAndAudit, type SeoTrigger } from '@/lib/seo';

export const dynamic = 'force-dynamic';

function isAuthorized(req: NextRequest): boolean {
  const internalKey = req.headers.get('x-seo-internal-key');
  if (internalKey && internalKey === getInternalSeoSecret()) return true;

  const expectedBearer = process.env['ADMIN_PASSWORD'] || 'shaanbelchada-local-seo-secret';
  const authHeader = req.headers.get('authorization');
  if (authHeader === `Bearer ${expectedBearer}`) return true;

  return false;
}

async function handleRefresh(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  let requestedTrigger: SeoTrigger = 'scheduled';
  try {
    if (req.method === 'POST') {
      const body = (await req.json().catch(() => ({}))) as { trigger?: SeoTrigger };
      if (
        body.trigger === 'scheduled' ||
        body.trigger === 'startup' ||
        body.trigger === 'manual' ||
        body.trigger === 'cms-save'
      ) {
        requestedTrigger = body.trigger;
      }
    }
  } catch {
    // default scheduled
  }

  if (req.nextUrl.searchParams.get('checkDue') === '1') {
    const [saved, content] = await Promise.all([readSavedSeoStatus(), getContent()]);
    const intervalMs = (content.seo.refreshIntervalHours || 6) * 3600_000;
    const lastRunMs = saved?.lastRunAt ? Date.parse(saved.lastRunAt) : 0;
    const isDue = !saved || !lastRunMs || Date.now() - lastRunMs >= intervalMs;
    if (!isDue) {
      return NextResponse.json({ ok: true, skipped: true, nextRunAt: saved.nextRunAt });
    }
    if (saved && requestedTrigger === 'startup') {
      requestedTrigger = 'scheduled';
    }
  }

  const snapshot = await runSeoRefreshAndAudit(requestedTrigger);

  revalidatePath('/', 'layout');
  revalidatePath('/');
  revalidatePath('/photos');
  revalidatePath('/press-kit');
  revalidatePath('/sitemap.xml');
  revalidatePath('/admin');

  return NextResponse.json({ ok: true, snapshot });
}

export async function POST(req: NextRequest) {
  return handleRefresh(req);
}

export async function GET(req: NextRequest) {
  return handleRefresh(req);
}
