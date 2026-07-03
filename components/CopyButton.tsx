'use client';

import { useState } from 'react';

/** Copy-to-clipboard button for the press bios. */
export default function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      // Clipboard blocked (e.g. insecure context) — no-op.
    }
  }

  return (
    <button className={`copy-btn${done ? ' done' : ''}`} onClick={copy} type="button">
      {done ? 'Copied ✓' : 'Copy'}
    </button>
  );
}
