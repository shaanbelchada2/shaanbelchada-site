export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return;
  if (process.env.NEXT_PHASE === 'phase-production-build') return;

  const g = globalThis as unknown as { __sbSeoSchedulerStarted?: boolean };
  if (g.__sbSeoSchedulerStarted) return;
  g.__sbSeoSchedulerStarted = true;

  const isDev = process.env['APP_ENV'] === 'development';
  const port = process.env['PORT'] || (isDev ? '3001' : '3000');
  const token = process.env['ADMIN_PASSWORD'] || 'shaanbelchada-local-seo-secret';

  const pingRefresh = async (isStartup: boolean) => {
    try {
      await fetch(`http://127.0.0.1:${port}/api/seo/refresh?checkDue=1`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ trigger: isStartup ? 'startup' : 'scheduled' }),
        signal: AbortSignal.timeout(15_000),
      });
    } catch {
      // Non-fatal background check; retries on next heartbeat
    }
  };

  const bootTimer = setTimeout(() => {
    void pingRefresh(true);
  }, 12_000);
  if (typeof (bootTimer as unknown as { unref?: () => void }).unref === 'function') {
    (bootTimer as unknown as { unref: () => void }).unref();
  }

  const heartbeat = setInterval(() => {
    void pingRefresh(false);
  }, 15 * 60_000);
  if (typeof (heartbeat as unknown as { unref?: () => void }).unref === 'function') {
    (heartbeat as unknown as { unref: () => void }).unref();
  }
}
