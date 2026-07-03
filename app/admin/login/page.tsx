import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Team Login',
  robots: { index: false, follow: false },
};

export default async function AdminLogin({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <div className="adm-login">
      <form className="adm-login-card" method="post" action="/api/admin/login">
        <Image src="/images/sb-monogram-white.png" alt="Shaan Belchada" width={64} height={64} />
        <h1 className="display">Team Access</h1>
        <p>The admin area is for Shaan&apos;s team — press boilerplate, assets and site management.</p>
        {error && <div className="adm-error">Wrong username or password — try again.</div>}
        <input type="text" name="username" placeholder="Username" autoFocus required autoComplete="username" />
        <input type="password" name="password" placeholder="Password" required autoComplete="current-password" />
        <button className="btn btn-red" type="submit">
          Enter →
        </button>
        <a className="adm-back" href="/">
          ← Back to the website
        </a>
      </form>
    </div>
  );
}
