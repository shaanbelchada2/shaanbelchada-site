'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { SiteContent, SiteImages, SiteLinks } from '@/lib/cms';
import { IMAGE_SLOTS, LINK_FIELDS } from '@/lib/cms';
import CopyButton from './CopyButton';

type Status = { kind: 'idle' | 'saving' | 'ok' | 'err'; msg?: string };

function StatusChip({ s }: { s: Status }) {
  if (s.kind === 'idle') return null;
  const cls = s.kind === 'ok' ? 'adm-status ok' : s.kind === 'err' ? 'adm-status err' : 'adm-status';
  return <span className={cls}>{s.kind === 'saving' ? 'Saving…' : s.kind === 'ok' ? 'Saved ✓ Live in seconds' : `Error: ${s.msg}`}</span>;
}

export default function AdminPanel({ content }: { content: SiteContent }) {
  const router = useRouter();
  const [text, setText] = useState(content.text);
  const [contact, setContact] = useState(content.contact);
  const [linkVals, setLinkVals] = useState<SiteLinks>(content.links);
  const [reels, setReels] = useState<string[]>([...content.reels, '', '', '', '', '', ''].slice(0, 6));
  const [images, setImages] = useState(content.images);
  const [status, setStatus] = useState<Record<string, Status>>({});

  function setS(section: string, s: Status) {
    setStatus((prev) => ({ ...prev, [section]: s }));
  }

  async function save(section: string, payload: object) {
    setS(section, { kind: 'saving' });
    try {
      const res = await fetch('/api/admin/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || res.statusText);
      setS(section, { kind: 'ok' });
      router.refresh();
      setTimeout(() => setS(section, { kind: 'idle' }), 3500);
    } catch (e) {
      setS(section, { kind: 'err', msg: e instanceof Error ? e.message : 'failed' });
    }
  }

  async function upload(slot: keyof SiteImages, file: File) {
    setS(slot, { kind: 'saving' });
    try {
      const fd = new FormData();
      fd.set('slot', slot);
      fd.set('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || res.statusText);
      setImages((prev) => ({ ...prev, [slot]: data.url }));
      setS(slot, { kind: 'ok' });
      router.refresh();
      setTimeout(() => setS(slot, { kind: 'idle' }), 3500);
    } catch (e) {
      setS(slot, { kind: 'err', msg: e instanceof Error ? e.message : 'failed' });
    }
  }

  return (
    <>
      {/* 01 — SITE TEXT */}
      <section className="adm-blk" id="text">
        <div className="pk-blk-head">
          <span className="pk-blk-n">01</span>
          <span className="pk-blk-l">Site Text · edits go live on save</span>
        </div>

        <label className="adm-label">Hero tagline</label>
        <input className="adm-input" value={text.tagline} onChange={(e) => setText({ ...text, tagline: e.target.value })} />

        <label className="adm-label">Pull quote (About section)</label>
        <textarea className="adm-input" rows={2} value={text.quote} onChange={(e) => setText({ ...text, quote: e.target.value })} />

        <label className="adm-label">About — paragraph 1 <i>(leave empty to use the original designed text)</i></label>
        <textarea className="adm-input" rows={3} value={text.about1} onChange={(e) => setText({ ...text, about1: e.target.value })} />
        <label className="adm-label">About — paragraph 2</label>
        <textarea className="adm-input" rows={3} value={text.about2} onChange={(e) => setText({ ...text, about2: e.target.value })} />
        <label className="adm-label">About — paragraph 3</label>
        <textarea className="adm-input" rows={3} value={text.about3} onChange={(e) => setText({ ...text, about3: e.target.value })} />

        <div className="adm-actions">
          <button className="btn btn-red" onClick={() => save('text', { text })} type="button">Save text</button>
          <StatusChip s={status.text ?? { kind: 'idle' }} />
        </div>
      </section>

      {/* 02 — PRESS KIT BIOS */}
      <section className="adm-blk" id="press">
        <div className="pk-blk-head">
          <span className="pk-blk-n">02</span>
          <span className="pk-blk-l">Ready-to-use Press Kit · edit &amp; copy</span>
        </div>

        {(
          [
            ['bioShort', 'Short bio · one line'],
            ['bioFull', 'Full bio · ~100 words'],
            ['bioCaption', 'Caption bio · social / programmes'],
          ] as const
        ).map(([key, label]) => (
          <div key={key}>
            <div className="adm-label-row">
              <label className="adm-label">{label}</label>
              <CopyButton text={text[key]} />
            </div>
            <textarea
              className="adm-input"
              rows={key === 'bioFull' ? 6 : 3}
              value={text[key]}
              onChange={(e) => setText({ ...text, [key]: e.target.value })}
            />
          </div>
        ))}

        <div className="adm-actions">
          <button className="btn btn-red" onClick={() => save('press', { text })} type="button">Save bios</button>
          <StatusChip s={status.press ?? { kind: 'idle' }} />
        </div>
      </section>

      {/* 03 — PICTURES */}
      <section className="adm-blk" id="pictures">
        <div className="pk-blk-head">
          <span className="pk-blk-n">03</span>
          <span className="pk-blk-l">Pictures · upload replaces the live image</span>
        </div>
        <div className="adm-imgs">
          {IMAGE_SLOTS.map((s) => (
            <div className="adm-img" key={s.key}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={images[s.key]} alt={s.label} />
              <div className="adm-img-meta">
                <b>{s.label}</b>
                <span>{s.hint}</span>
                <label className="adm-upload">
                  Replace…
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) upload(s.key, f);
                      e.target.value = '';
                    }}
                  />
                </label>
                <StatusChip s={status[s.key] ?? { kind: 'idle' }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 04 — INSTAGRAM */}
      <section className="adm-blk" id="instagram">
        <div className="pk-blk-head">
          <span className="pk-blk-n">04</span>
          <span className="pk-blk-l">Instagram · up to 6 reels play inline on the site</span>
        </div>
        <p className="adm-fine" style={{ marginBottom: 14 }}>
          On Instagram: open a reel → <b>Share → Copy link</b> → paste below. Leave all six empty to show the live profile
          feed instead.
        </p>
        {reels.map((r, i) => (
          <input
            key={i}
            className="adm-input"
            placeholder={`https://www.instagram.com/reel/… (slot ${i + 1})`}
            value={r}
            onChange={(e) => setReels(reels.map((x, xi) => (xi === i ? e.target.value : x)))}
          />
        ))}
        <div className="adm-actions">
          <button className="btn btn-red" onClick={() => save('reels', { reels: reels.filter(Boolean) })} type="button">
            Save reels
          </button>
          <StatusChip s={status.reels ?? { kind: 'idle' }} />
        </div>
      </section>

      {/* 05 — STREAMING & SOCIAL LINKS */}
      <section className="adm-blk" id="links">
        <div className="pk-blk-head">
          <span className="pk-blk-n">05</span>
          <span className="pk-blk-l">Streaming &amp; Social Links</span>
        </div>
        <p className="adm-fine" style={{ marginBottom: 14 }}>
          These power every Spotify / Apple / YouTube / Instagram / Facebook / Linktree button across the site and press
          kit. Paste the full link (starting with https://).
        </p>
        {LINK_FIELDS.map((f) => (
          <div key={f.key}>
            <label className="adm-label">{f.label}</label>
            <input
              className="adm-input"
              type="url"
              placeholder={f.placeholder}
              value={linkVals[f.key]}
              onChange={(e) => setLinkVals({ ...linkVals, [f.key]: e.target.value })}
            />
          </div>
        ))}
        <div className="adm-actions">
          <button className="btn btn-red" onClick={() => save('links', { links: linkVals })} type="button">Save links</button>
          <StatusChip s={status.links ?? { kind: 'idle' }} />
        </div>
      </section>

      {/* 06 — CONTACT */}
      <section className="adm-blk" id="contact">
        <div className="pk-blk-head">
          <span className="pk-blk-n">06</span>
          <span className="pk-blk-l">Manager Contact</span>
        </div>
        <label className="adm-label">Manager name</label>
        <input className="adm-input" value={contact.managerName} onChange={(e) => setContact({ ...contact, managerName: e.target.value })} />
        <label className="adm-label">Phone / WhatsApp</label>
        <input className="adm-input" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} />
        <label className="adm-label">Email</label>
        <input className="adm-input" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
        <div className="adm-actions">
          <button className="btn btn-red" onClick={() => save('contact', { contact })} type="button">Save contact</button>
          <StatusChip s={status.contact ?? { kind: 'idle' }} />
        </div>
      </section>
    </>
  );
}
