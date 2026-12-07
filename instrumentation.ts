export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return;
  if (process.env.NEXT_PHASE === 'phase-production-build') return;

  const g = globalThis as unknown as { __sbSeoSchedulerStarted?: boolean };
  if (g.__sbSeoSchedulerStarted) return;
  g.__sbSeoSchedulerStarted = true;

  const { getContent } = await import('./lib/cms');
  const { getInternalSeoSecret, isDevEnvironment, readSavedSeoStatus } = await import('./lib/seo');

  const getLocalPort = () =>
    process.env.PORT || (isDevEnvironment() ? '3001' : '3000');

  const checkAndTrigger = async (isStartup: boolean) => {
    try {
      const [saved, content] = await Promise.all([readSavedSeoStatus(), getContent()]);
      const intervalMs = (content.seo.refreshIntervalHours || 6) * 3600_000;
      const lastRunMs = saved?.lastRunAt ? Date.parse(saved.lastRunAt) : 0;
      const isDue = !saved || !lastRunMs || Date.now() - lastRunMs >= intervalMs;

      if (!isDue) return;

      const port = getLocalPort();
      await fetch(`http://127.0.0.1:${port}/api/seo/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-seo-internal-key': getInternalSeoSecret(),
        },
        body: JSON.stringify({ trigger: isStartup && !saved ? 'startup' : 'scheduled' }),
        signal: AbortSignal.timeout(15_000),
      });
    } catch {
      // Non-fatal background check; retries on next heartbeat
    }
  };

  const bootTimer = setTimeout(() => {
    void checkAndTrigger(true);
  }, 12_000);
  if (typeof bootTimer.unref === 'function') bootTimer.unref();

  const heartbeat = setInterval(() => {
    void checkAndTrigger(false);
  }, 15 * 60_000);
  if (typeof heartbeat.unref === 'function') heartbeat.unref();
}
