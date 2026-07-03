/** Shared admin session-token logic (middleware + API routes). */

export const ADMIN_COOKIE = 'sb_admin';
const SALT = 'sb-epk-2026';

export async function adminToken(): Promise<string | null> {
  const user = process.env.ADMIN_USERNAME;
  const pw = process.env.ADMIN_PASSWORD;
  if (!user || !pw) return null;
  const data = new TextEncoder().encode(`${user}:${pw}:${SALT}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function isAuthed(cookieValue: string | undefined): Promise<boolean> {
  if (!cookieValue) return false;
  const expected = await adminToken();
  return !!expected && cookieValue === expected;
}
