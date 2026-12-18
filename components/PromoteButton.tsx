'use client';

import { useState } from 'react';

export default function PromoteButton() {
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'err'>('idle');
  const [errMsg, setErrMsg] = useState('');

  async function handlePromote() {
    if (!window.confirm('Promote your current Dev theme, text, layout, and uploaded photos to live www.shaanbelchada.com?')) {
      return;
    }
    setState('busy');
    setErrMsg('');
    try {
      const res = await fetch('/api/admin/promote', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || res.statusText);
      setState('done');
      setTimeout(() => setState('idle'), 4000);
    } catch (e) {
      setErrMsg(e instanceof Error ? e.message : 'Promotion failed');
      setState('err');
    }
  }

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <button
        type="button"
        className="pk-btn red"
        onClick={handlePromote}
        disabled={state === 'busy'}
        title="Push Dev CMS content & uploads to www.shaanbelchada.com"
      >
        {state === 'busy' ? 'Promoting…' : state === 'done' ? 'Live on Prod ✓' : 'Promote to Prod ↑'}
      </button>
      {state === 'err' && (
        <span style={{ fontSize: 11, color: '#f87171', fontWeight: 600 }}>{errMsg}</span>
      )}
    </span>
  );
}
