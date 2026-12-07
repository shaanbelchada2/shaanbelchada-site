import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getInternalSeoSecret, runSeoRefreshAndAudit, type SeoTrigger } from '@/lib/seo';

export const dynamic = 'force-dynamic';

function isAuthorized(req: NextRequest): boolean {
  const internalKey = req.headers.get('x-seo-internal-key');
  if (internalKey && internalKey === getInternalSeoSecret()) return true;

  const adminPw = process.env['ADMIN_PASSWORD'];
  const authHeader = req.headers.get('authorization');
  if (adminPw && authHeader === `Bearer ${adminPw}`) return true;

  return false;
}

async function handleRefresh(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  let trigger: SeoTrigger = 'scheduled';
  try {
    if (req.method === 'POST') {
      const body = (await req.json().catch(() => ({}))) as { trigger?: SeoTrigger };
      if (
        body.trigger === 'scheduled' ||
        body.trigger === 'startup' ||
        body.trigger === 'manual' ||
        body.trigger === 'cms-save'
      ) {
        trigger = body.trigger;
      }
    }
  } catch {
    // default scheduled
  }

  const snapshot = await runSeoRefreshAndAudit(trigger);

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
