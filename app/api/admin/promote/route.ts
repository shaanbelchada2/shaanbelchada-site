import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'node:fs';
import path from 'node:path';

export async function POST(req: NextRequest) {
  if (process.env['APP_ENV'] !== 'development') {
    return NextResponse.json({ error: 'Promotion is only available from the Development environment' }, { status: 400 });
  }

  const prodDir = process.env['PROD_DIR'] || '/var/www/shaanbelchada';
  const devDir = process.cwd();

  // 1. Copy .local-cms.json overrides from Dev -> Production
  const devCms = path.join(devDir, '.local-cms.json');
  const prodCms = path.join(prodDir, '.local-cms.json');
  try {
    await fs.copyFile(devCms, prodCms);
  } catch {
    // No overrides saved yet — safe to continue
  }

  // 2. Sync any uploaded assets from Dev public/uploads -> Production public/uploads
  const devUploads = path.join(devDir, 'public', 'uploads');
  const prodUploads = path.join(prodDir, 'public', 'uploads');
  try {
    await fs.mkdir(prodUploads, { recursive: true });
    const files = await fs.readdir(devUploads);
    for (const f of files) {
      await fs.copyFile(path.join(devUploads, f), path.join(prodUploads, f));
    }
  } catch {
    // No uploads yet
  }

  // 3. Revalidate Production Next.js cache (127.0.0.1:3000)
  const prodPort = process.env['PROD_PORT'] || '3000';
  const cookie = req.headers.get('cookie') || '';
  try {
    const rev = await fetch(`http://127.0.0.1:${prodPort}/api/admin/revalidate`, {
      method: 'POST',
      headers: { cookie },
    });
    if (!rev.ok) {
      return NextResponse.json({ error: `Synced files, but production cache refresh returned ${rev.status}` }, { status: 502 });
    }
  } catch (e) {
    return NextResponse.json(
      { error: `Synced files, but could not reach production server: ${e instanceof Error ? e.message : 'unknown'}` },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, promotedAt: new Date().toISOString() });
}
