'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type {
  EditableRelease,
  HeroMotion,
  HeroMotionStyle,
  ImageFrame,
  PhotoCategory,
  SectionId,
  SeoStatusSnapshot,
  SiteContent,
  SiteImages,
  SiteLayout,
  SiteLinks,
  SiteSeo,
  SiteTheme,
} from '@/lib/cmsTypes';
import { ALL_SECTIONS, DEFAULT_FRAME, DEFAULT_HERO_MOTION, DEFAULT_SEO, IMAGE_SLOTS, LINK_FIELDS, THEME_PRESETS } from '@/lib/cmsTypes';
import CopyButton from './CopyButton';
import SeoAdminTab from './SeoAdminTab';

type Status = { kind: 'idle' | 'saving' | 'ok' | 'err'; msg?: string };
type TabId = 'theme' | 'layout' | 'copy' | 'albums' | 'photos' | 'images' | 'social' | 'press' | 'seo';

function StatusChip({ s }: { s: Status }) {
  if (s.kind === 'idle') return null;
  const cls = s.kind === 'ok' ? 'adm-status ok' : s.kind === 'err' ? 'adm-status err' : 'adm-status';
  return <span className={cls}>{s.kind === 'saving' ? 'Saving…' : s.kind === 'ok' ? 'Saved ✓ Preview updated' : `Error: ${s.msg}`}</span>;
}

function FrameControls({
  frame,
  onChange,
}: {
  frame: ImageFrame;
  onChange: (next: ImageFrame) => void;
}) {
  return (
    <div className="adm-frame-box">
      <div className="adm-frame-row">
        <label>
          X {frame.posX}%
          <input type="range" min={0} max={100} value={frame.posX} onChange={(e) => onChange({ ...frame, posX: Number(e.target.value) })} />
        </label>
        <label>
          Y {frame.posY}%
          <input type="range" min={0} max={100} value={frame.posY} onChange={(e) => onChange({ ...frame, posY: Number(e.target.value) })} />
        </label>
        <label>
          Zoom {frame.zoom.toFixed(2)}×
          <input type="range" min={1} max={2.2} step={0.05} value={frame.zoom} onChange={(e) => onChange({ ...frame, zoom: Number(e.target.value) })} />
        </label>
      </div>
      <div className="adm-frame-fit">
        <button
          type="button"
          className={`pk-btn${frame.fit === 'cover' ? ' red' : ''}`}
          onClick={() => onChange({ ...frame, fit: 'cover' })}
        >
          Fill / Crop
        </button>
        <button
          type="button"
          className={`pk-btn${frame.fit === 'contain' ? ' red' : ''}`}
          onClick={() => onChange({ ...frame, fit: 'contain' })}
        >
          Fit Whole Image
        </button>
      </div>
    </div>
  );
}

const MOTION_STYLES: { id: HeroMotionStyle; label: string }[] = [
  { id: 'ken-burns', label: 'Zoom & Gentle Pan' },
  { id: 'zoom-pulse', label: 'Zoom In / Out' },
  { id: 'pan-drift', label: 'Floating Drift' },
  { id: 'none', label: 'Static (Off)' },
];

function HeroMotionControls({
  motion,
  onChange,
}: {
  motion: HeroMotion;
  onChange: (next: HeroMotion) => void;
}) {
  return (
    <div className="adm-frame-box" style={{ marginTop: 10, padding: '14px 16px', background: 'var(--panel)', borderRadius: 12, border: '1px solid var(--line)' }}>
      <div className="adm-label-row" style={{ marginBottom: 6 }}>
        <span className="adm-label" style={{ margin: 0 }}>Hero Image Animation (Zoom &amp; Movement)</span>
        <button
          type="button"
          className="pk-btn"
          style={{ padding: '4px 10px', fontSize: 9.5 }}
          onClick={() => onChange({ ...DEFAULT_HERO_MOTION })}
        >
          Reset Default
        </button>
      </div>
      <div className="adm-actions" style={{ marginTop: 4, marginBottom: 10, gap: 8 }}>
        {MOTION_STYLES.map((m) => (
          <button
            key={m.id}
            type="button"
            className={`pk-btn${motion.style === m.id ? ' red' : ''}`}
            onClick={() => onChange({ ...motion, style: m.id })}
          >
            {m.label}
          </button>
        ))}
      </div>
      {motion.style !== 'none' && (
        <div className="adm-two-col" style={{ gap: 12 }}>
          <label className="adm-color-item">
            <span>Zoom In / Out ({motion.zoomAmount}%)</span>
            <input
              type="range"
              min={2}
              max={18}
              step={1}
              value={motion.zoomAmount}
              style={{ accentColor: 'var(--red-hot)' }}
              onChange={(e) => onChange({ ...motion, zoomAmount: Number(e.target.value) })}
            />
          </label>
          <label className="adm-color-item">
            <span>Movement Drift ({motion.panAmount}px)</span>
            <input
              type="range"
              min={0}
              max={36}
              step={2}
              value={motion.panAmount}
              style={{ accentColor: 'var(--red-hot)' }}
              onChange={(e) => onChange({ ...motion, panAmount: Number(e.target.value) })}
            />
          </label>
          <label className="adm-color-item">
            <span>Zoom / Drift Speed ({motion.cycleSec}s)</span>
            <input
              type="range"
              min={5}
              max={22}
              step={1}
              value={motion.cycleSec}
              style={{ accentColor: 'var(--red-hot)' }}
              onChange={(e) => onChange({ ...motion, cycleSec: Number(e.target.value) })}
            />
          </label>
          <label className="adm-color-item">
            <span>Slide Change Every ({motion.slideIntervalSec}s)</span>
            <input
              type="range"
              min={3}
              max={12}
              step={0.5}
              value={motion.slideIntervalSec}
              style={{ accentColor: 'var(--red-hot)' }}
              onChange={(e) => onChange({ ...motion, slideIntervalSec: Number(e.target.value) })}
            />
          </label>
        </div>
      )}
    </div>
  );
}

const TABS: { id: TabId; label: string }[] = [
  { id: 'theme', label: 'Theme & Colors' },
  { id: 'layout', label: 'Layout & Sections' },
  { id: 'copy', label: 'All Text' },
  { id: 'albums', label: 'Albums & Covers' },
  { id: 'photos', label: 'Photo Gallery' },
  { id: 'images', label: 'Hero & Images' },
  { id: 'social', label: 'Reels & Links' },
  { id: 'press', label: 'Press & Contact' },
  { id: 'seo', label: 'SEO & Search' },
];

export default function AdminPanel({
  content,
  initialSeoStatus,
}: {
  content: SiteContent;
  initialSeoStatus: SeoStatusSnapshot;
}) {
  const router = useRouter();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const previewWrapRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<TabId>('theme');
  const [viewport, setViewport] = useState<'bigscreen' | 'laptop' | 'tablet' | 'mobile'>('laptop');
  const [scale, setScale] = useState(1);
  const [theme, setTheme] = useState<SiteTheme>(content.theme);
  const [heroMotion, setHeroMotion] = useState<HeroMotion>(content.heroMotion ?? DEFAULT_HERO_MOTION);
  const [layout, setLayout] = useState<SiteLayout>(content.layout);
  const [text, setText] = useState(content.text);
  const [releases, setReleases] = useState<EditableRelease[]>(content.releases);
  const [photoCategories, setPhotoCategories] = useState<PhotoCategory[]>(content.photoCategories);
  const [newCatTitle, setNewCatTitle] = useState('');
  const [contact, setContact] = useState(content.contact);
  const [linkVals, setLinkVals] = useState<SiteLinks>(content.links);
  const [reels, setReels] = useState<string[]>([...content.reels, '', '', '', '', '', ''].slice(0, 6));
  const [images, setImages] = useState(content.images);
  const [imageFrames, setImageFrames] = useState<Partial<Record<keyof SiteImages, ImageFrame>>>(content.imageFrames ?? {});
  const [seo, setSeo] = useState<SiteSeo>(content.seo ?? DEFAULT_SEO);
  const [seoStatus, setSeoStatus] = useState<SeoStatusSnapshot>(initialSeoStatus);
  const [seoRefreshing, setSeoRefreshing] = useState(false);
  const [status, setStatus] = useState<Record<string, Status>>({});

  const previewDims =
    viewport === 'bigscreen'
      ? { w: 1920, h: 1080, label: '1920 × 1080 (Big Screen)' }
      : viewport === 'laptop'
        ? { w: 1366, h: 768, label: '1366 × 768 (Laptop)' }
        : viewport === 'tablet'
          ? { w: 820, h: 1080, label: '820 × 1080 (Tablet)' }
          : { w: 390, h: 844, label: '390 × 844 (Phone)' };

  useEffect(() => {
    const el = previewWrapRef.current;
    if (!el) return;
    const targetW = previewDims.w;
    const targetH = previewDims.h;
    const update = () => {
      const availW = Math.max(240, el.clientWidth - 28);
      const availH = Math.max(320, window.innerHeight * 0.72);
      setScale(Math.min(1, availW / targetW, availH / targetH));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [previewDims.w, previewDims.h]);

  function setS(section: string, s: Status) {
    setStatus((prev) => ({ ...prev, [section]: s }));
  }

  function refreshPreview() {
    if (iframeRef.current) {
      iframeRef.current.src = `/?preview=${Date.now()}`;
    }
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
      if (data.seo) setSeoStatus(data.seo);
      setS(section, { kind: 'ok' });
      router.refresh();
      refreshPreview();
      setTimeout(() => setS(section, { kind: 'idle' }), 3500);
    } catch (e) {
      setS(section, { kind: 'err', msg: e instanceof Error ? e.message : 'failed' });
    }
  }

  async function refreshSeoAudit() {
    setSeoRefreshing(true);
    try {
      const res = await fetch('/api/admin/seo', { method: 'POST' });
      const data = await res.json();
      if (res.ok && data && typeof data.score === 'number') {
        setSeoStatus(data);
      }
      router.refresh();
    } finally {
      setSeoRefreshing(false);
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
      refreshPreview();
      setTimeout(() => setS(slot, { kind: 'idle' }), 3500);
    } catch (e) {
      setS(slot, { kind: 'err', msg: e instanceof Error ? e.message : 'failed' });
    }
  }

  function applyPreset(key: string) {
    const p = THEME_PRESETS[key];
    if (!p) return;
    setTheme({
      preset: key,
      bg: p.bg,
      bg2: p.bg2,
      panel: p.panel,
      accent: p.accent,
      accentHot: p.accentHot,
      ink: p.ink,
      muted: p.muted,
      radius: p.radius,
    });
  }

  function moveSection(index: number, dir: -1 | 1) {
    const next = [...layout.order];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setLayout({ ...layout, order: next });
  }

  function toggleHidden(id: SectionId) {
    const isHidden = layout.hidden.includes(id);
    setLayout({
      ...layout,
      hidden: isHidden ? layout.hidden.filter((x) => x !== id) : [...layout.hidden, id],
    });
  }

  function updateRelease(idx: number, patch: Partial<EditableRelease>) {
    setReleases((prev) => prev.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  }

  function addPhotoCategory() {
    const title = newCatTitle.trim();
    if (!title) return;
    const id = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36)}`;
    setPhotoCategories((prev) => [...prev, { id, title, description: '', photos: [] }]);
    setNewCatTitle('');
  }

  function removePhotoCategory(catId: string) {
    setPhotoCategories((prev) => prev.filter((c) => c.id !== catId));
  }

  function movePhotoCategory(index: number, dir: -1 | 1) {
    setPhotoCategories((prev) => {
      const next = [...prev];
      const target = index + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  function updatePhotoCategory(catId: string, patch: Partial<PhotoCategory>) {
    setPhotoCategories((prev) => prev.map((c) => (c.id === catId ? { ...c, ...patch } : c)));
  }

  async function uploadToCategory(catId: string, files: FileList) {
    setS(`cat-${catId}`, { kind: 'saving' });
    try {
      const added: { id: string; url: string; caption: string }[] = [];
      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.set('slot', 'gallery');
        fd.set('file', file);
        const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || res.statusText);
        added.push({
          id: `ph-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
          url: data.url,
          caption: file.name.replace(/\.[^.]+$/, ''),
        });
      }
      const next = photoCategories.map((c) => (c.id === catId ? { ...c, photos: [...c.photos, ...added] } : c));
      setPhotoCategories(next);
      await save('photos', { photoCategories: next });
      setS(`cat-${catId}`, { kind: 'ok' });
      setTimeout(() => setS(`cat-${catId}`, { kind: 'idle' }), 3000);
    } catch (e) {
      setS(`cat-${catId}`, { kind: 'err', msg: e instanceof Error ? e.message : 'failed' });
    }
  }

  function updatePhotoCaption(catId: string, photoId: string, caption: string) {
    setPhotoCategories((prev) =>
      prev.map((c) =>
        c.id === catId ? { ...c, photos: c.photos.map((p) => (p.id === photoId ? { ...p, caption } : p)) } : c
      )
    );
  }

  function updatePhotoFrame(catId: string, photoId: string, frame: ImageFrame) {
    setPhotoCategories((prev) =>
      prev.map((c) =>
        c.id === catId ? { ...c, photos: c.photos.map((p) => (p.id === photoId ? { ...p, frame } : p)) } : c
      )
    );
  }

  function updateSlotFrame(slot: keyof SiteImages, frame: ImageFrame) {
    setImageFrames((prev) => ({ ...prev, [slot]: frame }));
  }

  function removePhoto(catId: string, photoId: string) {
    setPhotoCategories((prev) =>
      prev.map((c) => (c.id === catId ? { ...c, photos: c.photos.filter((p) => p.id !== photoId) } : c))
    );
  }

  return (
    <div className="adm-studio">
      {/* LEFT CUSTOMIZER */}
      <div className="adm-editor">
        <div className="adm-tabs" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className={`adm-tab${tab === t.id ? ' on' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.id === 'seo' ? `SEO (${seoStatus.score})` : t.label}
            </button>
          ))}
        </div>

        <div className="adm-pane">
          {tab === 'theme' && (
            <section className="adm-blk">
              <div className="pk-blk-head">
                <span className="pk-blk-n">01</span>
                <span className="pk-blk-l">Theme Presets &amp; Color Schemes</span>
              </div>

              <div className="adm-presets">
                {Object.entries(THEME_PRESETS).map(([key, p]) => (
                  <button
                    key={key}
                    type="button"
                    className={`adm-preset${theme.preset === key ? ' on' : ''}`}
                    onClick={() => applyPreset(key)}
                  >
                    <span className="adm-swatches">
                      <i style={{ background: p.bg }} />
                      <i style={{ background: p.panel }} />
                      <i style={{ background: p.accent }} />
                      <i style={{ background: p.ink }} />
                    </span>
                    <b>{p.label}</b>
                  </button>
                ))}
              </div>

              <div className="adm-color-grid">
                {(
                  [
                    ['bg', 'Page Background'],
                    ['bg2', 'Alternate Band'],
                    ['panel', 'Card / Surface'],
                    ['accent', 'Primary Accent'],
                    ['accentHot', 'Accent Hover'],
                    ['ink', 'Primary Text'],
                    ['muted', 'Secondary Text'],
                  ] as const
                ).map(([field, label]) => (
                  <label className="adm-color-item" key={field}>
                    <span>{label}</span>
                    <div className="adm-color-ctrl">
                      <input
                        type="color"
                        value={theme[field]}
                        onChange={(e) => setTheme({ ...theme, preset: 'custom', [field]: e.target.value })}
                      />
                      <code>{theme[field]}</code>
                    </div>
                  </label>
                ))}
              </div>

              <label className="adm-label">Corner &amp; Button Style</label>
              <div className="adm-actions" style={{ marginTop: 6 }}>
                <button
                  type="button"
                  className={`pk-btn${theme.radius === 'sharp' ? ' red' : ''}`}
                  onClick={() => setTheme({ ...theme, radius: 'sharp' })}
                >
                  Sharp Editorial
                </button>
                <button
                  type="button"
                  className={`pk-btn${theme.radius === 'apple' ? ' red' : ''}`}
                  onClick={() => setTheme({ ...theme, radius: 'apple' })}
                >
                  Apple / Patreon Pill
                </button>
              </div>

              <div style={{ marginTop: 18 }}>
                <HeroMotionControls motion={heroMotion} onChange={setHeroMotion} />
              </div>

              <div className="adm-actions">
                <button className="btn btn-red" onClick={() => save('theme', { theme, heroMotion })} type="button">
                  Publish Theme &amp; Motion
                </button>
                <StatusChip s={status.theme ?? { kind: 'idle' }} />
              </div>
            </section>
          )}

          {tab === 'layout' && (
            <section className="adm-blk">
              <div className="pk-blk-head">
                <span className="pk-blk-n">02</span>
                <span className="pk-blk-l">Section Order &amp; Visibility</span>
              </div>
              <div className="adm-sec-list">
                {layout.order.map((id, idx) => {
                  const meta = ALL_SECTIONS.find((s) => s.id === id);
                  const hidden = layout.hidden.includes(id);
                  return (
                    <div className={`adm-sec-row${hidden ? ' hidden' : ''}`} key={id}>
                      <div>
                        <b>{meta?.label ?? id}</b>
                        <span>#{id}</span>
                      </div>
                      <div className="adm-sec-btns">
                        <button type="button" className="pk-btn" onClick={() => moveSection(idx, -1)} disabled={idx === 0}>
                          ↑
                        </button>
                        <button
                          type="button"
                          className="pk-btn"
                          onClick={() => moveSection(idx, 1)}
                          disabled={idx === layout.order.length - 1}
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          className={`pk-btn${hidden ? '' : ' red'}`}
                          onClick={() => toggleHidden(id)}
                        >
                          {hidden ? 'Hidden' : 'Visible'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="adm-actions">
                <button className="btn btn-red" onClick={() => save('layout', { layout })} type="button">
                  Save Layout
                </button>
                <StatusChip s={status.layout ?? { kind: 'idle' }} />
              </div>
            </section>
          )}

          {tab === 'copy' && (
            <section className="adm-blk">
              <div className="pk-blk-head">
                <span className="pk-blk-n">03</span>
                <span className="pk-blk-l">Edit Every Text Block</span>
              </div>

              {(
                [
                  ['heroEyebrow', 'Hero Eyebrow'],
                  ['heroFirst', 'Hero Title — First Name'],
                  ['heroLast', 'Hero Title — Last Name'],
                  ['tagline', 'Hero Tagline'],
                  ['heroCtaPrimary', 'Hero Primary Button'],
                  ['heroCtaSecondary', 'Hero Secondary Button'],
                  ['heroCtaPress', 'Hero Press Kit Button'],
                  ['aboutHeading', 'About Section Heading'],
                  ['musicHeading', 'Discography Section Heading'],
                  ['instrumentsHeading', 'Instruments Section Heading'],
                  ['footerNote', 'Footer Note'],
                ] as const
              ).map(([field, label]) => (
                <div key={field}>
                  <label className="adm-label">{label}</label>
                  <input
                    className="adm-input"
                    value={text[field]}
                    onChange={(e) => setText({ ...text, [field]: e.target.value })}
                  />
                </div>
              ))}

              <label className="adm-label">Instruments Intro Paragraph</label>
              <textarea
                className="adm-input"
                rows={3}
                value={text.instrumentsIntro}
                onChange={(e) => setText({ ...text, instrumentsIntro: e.target.value })}
              />

              <label className="adm-label">Pull Quote (About Section)</label>
              <textarea className="adm-input" rows={2} value={text.quote} onChange={(e) => setText({ ...text, quote: e.target.value })} />

              <label className="adm-label">
                About — Paragraph 1 <i>(leave empty for original rich version)</i>
              </label>
              <textarea className="adm-input" rows={3} value={text.about1} onChange={(e) => setText({ ...text, about1: e.target.value })} />
              <label className="adm-label">About — Paragraph 2</label>
              <textarea className="adm-input" rows={3} value={text.about2} onChange={(e) => setText({ ...text, about2: e.target.value })} />
              <label className="adm-label">About — Paragraph 3</label>
              <textarea className="adm-input" rows={3} value={text.about3} onChange={(e) => setText({ ...text, about3: e.target.value })} />

              <div className="adm-actions">
                <button className="btn btn-red" onClick={() => save('text', { text })} type="button">
                  Save All Text
                </button>
                <StatusChip s={status.text ?? { kind: 'idle' }} />
              </div>
            </section>
          )}

          {tab === 'albums' && (
            <section className="adm-blk">
              <div className="pk-blk-head">
                <span className="pk-blk-n">04</span>
                <span className="pk-blk-l">Albums, Tracklists &amp; Updatable Covers</span>
              </div>

              {releases.map((r, idx) => {
                const slotKey: keyof SiteImages =
                  r.slug === 'echoes-of-the-undiscovered-earth'
                    ? 'coverEchoes'
                    : r.slug === 'the-harrowing'
                      ? 'coverHarrowing'
                      : 'coverWordsOnPaper';
                const currentCover = images[slotKey] || r.cover;
                return (
                  <div className="adm-release-card" key={r.slug}>
                    <div className="adm-release-top">
                      {currentCover ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={currentCover} alt={r.title} className="adm-release-thumb" />
                      ) : (
                        <div className="adm-release-thumb empty">No Cover</div>
                      )}
                      <div>
                        <b className="display" style={{ fontSize: 18 }}>{r.title}</b>
                        <label className="adm-upload" style={{ marginTop: 8 }}>
                          {status[slotKey]?.kind === 'saving' ? 'Uploading…' : 'Update Album Cover'}
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) upload(slotKey, f);
                              e.target.value = '';
                            }}
                          />
                        </label>
                        <StatusChip s={status[slotKey] ?? { kind: 'idle' }} />
                      </div>
                    </div>

                    <label className="adm-label">Album Title</label>
                    <input className="adm-input" value={r.title} onChange={(e) => updateRelease(idx, { title: e.target.value })} />

                    <div className="adm-two-col">
                      <div>
                        <label className="adm-label">Release Type</label>
                        <input className="adm-input" value={r.kind} onChange={(e) => updateRelease(idx, { kind: e.target.value })} />
                      </div>
                      <div>
                        <label className="adm-label">Release Date</label>
                        <input className="adm-input" value={r.date} onChange={(e) => updateRelease(idx, { date: e.target.value })} />
                      </div>
                    </div>

                    <label className="adm-label">Description</label>
                    <textarea className="adm-input" rows={3} value={r.desc} onChange={(e) => updateRelease(idx, { desc: e.target.value })} />

                    <label className="adm-label">Spotify URL</label>
                    <input className="adm-input" value={r.spotify ?? ''} onChange={(e) => updateRelease(idx, { spotify: e.target.value })} />

                    <label className="adm-label">Tracks (one per line)</label>
                    <textarea
                      className="adm-input"
                      rows={4}
                      value={(r.tracks ?? []).join('\n')}
                      onChange={(e) =>
                        updateRelease(idx, {
                          tracks: e.target.value
                            .split('\n')
                            .map((t) => t.trim())
                            .filter(Boolean),
                        })
                      }
                    />
                  </div>
                );
              })}

              <div className="adm-actions">
                <button className="btn btn-red" onClick={() => save('releases', { releases })} type="button">
                  Save All Albums
                </button>
                <StatusChip s={status.releases ?? { kind: 'idle' }} />
              </div>
            </section>
          )}

          {tab === 'photos' && (
            <section className="adm-blk">
              <div className="pk-blk-head">
                <span className="pk-blk-n">05</span>
                <span className="pk-blk-l">Photo Gallery (/photos) · categories &amp; uploads</span>
              </div>

              <div className="adm-add-cat">
                <input
                  className="adm-input"
                  style={{ marginBottom: 0 }}
                  placeholder="New photo type (e.g. Backstage, Tour, Studio…)"
                  value={newCatTitle}
                  onChange={(e) => setNewCatTitle(e.target.value)}
                />
                <button type="button" className="btn btn-red" onClick={addPhotoCategory}>
                  + Add Type
                </button>
              </div>

              {photoCategories.map((cat, idx) => (
                <div className="adm-release-card" key={cat.id}>
                  <div className="adm-label-row" style={{ marginBottom: 8 }}>
                    <b className="display" style={{ fontSize: 16 }}>{cat.title}</b>
                    <div className="adm-sec-btns">
                      <button
                        type="button"
                        className="pk-btn"
                        disabled={idx === 0}
                        onClick={() => movePhotoCategory(idx, -1)}
                        aria-label={`Move ${cat.title} up`}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="pk-btn"
                        disabled={idx === photoCategories.length - 1}
                        onClick={() => movePhotoCategory(idx, 1)}
                        aria-label={`Move ${cat.title} down`}
                      >
                        ↓
                      </button>
                      <button type="button" className="pk-btn" onClick={() => removePhotoCategory(cat.id)}>
                        Remove Type
                      </button>
                    </div>
                  </div>

                  <label className="adm-label">Category Name</label>
                  <input
                    className="adm-input"
                    value={cat.title}
                    onChange={(e) => updatePhotoCategory(cat.id, { title: e.target.value })}
                  />

                  <label className="adm-label">Description</label>
                  <input
                    className="adm-input"
                    placeholder="Short description for this section"
                    value={cat.description ?? ''}
                    onChange={(e) => updatePhotoCategory(cat.id, { description: e.target.value })}
                  />

                  <div className="adm-actions" style={{ marginTop: 10, marginBottom: 14 }}>
                    <label className="adm-upload" style={{ marginTop: 0 }}>
                      {status[`cat-${cat.id}`]?.kind === 'saving' ? 'Uploading…' : '+ Upload Photos'}
                      <input
                        type="file"
                        multiple
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => {
                          if (e.target.files?.length) uploadToCategory(cat.id, e.target.files);
                          e.target.value = '';
                        }}
                      />
                    </label>
                    <StatusChip s={status[`cat-${cat.id}`] ?? { kind: 'idle' }} />
                  </div>

                  {cat.photos.length > 0 && (
                    <div className="adm-gal-list">
                      {cat.photos.map((ph) => {
                        const fr = ph.frame ?? DEFAULT_FRAME;
                        return (
                          <div className="adm-gal-block" key={ph.id}>
                            <div className="adm-gal-item">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={ph.url}
                                alt={ph.caption || cat.title}
                                style={{
                                  objectPosition: `${fr.posX}% ${fr.posY}%`,
                                  objectFit: fr.fit,
                                  transform: fr.zoom !== 1 ? `scale(${fr.zoom})` : undefined,
                                }}
                              />
                              <input
                                className="adm-input"
                                style={{ marginBottom: 0 }}
                                placeholder="Caption"
                                value={ph.caption ?? ''}
                                onChange={(e) => updatePhotoCaption(cat.id, ph.id, e.target.value)}
                              />
                              <button type="button" className="pk-btn" onClick={() => removePhoto(cat.id, ph.id)}>
                                ✕
                              </button>
                            </div>
                            <FrameControls frame={fr} onChange={(next) => updatePhotoFrame(cat.id, ph.id, next)} />
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}

              <div className="adm-actions">
                <button className="btn btn-red" onClick={() => save('photos', { photoCategories })} type="button">
                  Save Photo Gallery
                </button>
                <StatusChip s={status.photos ?? { kind: 'idle' }} />
              </div>
            </section>
          )}

          {tab === 'images' && (
            <section className="adm-blk">
              <div className="pk-blk-head">
                <span className="pk-blk-n">05</span>
                <span className="pk-blk-l">Hero Motion &amp; Site Pictures</span>
              </div>

              <HeroMotionControls motion={heroMotion} onChange={setHeroMotion} />
              <div className="adm-actions" style={{ marginBottom: 22 }}>
                <button className="btn btn-red" onClick={() => save('heroMotion', { heroMotion })} type="button">
                  Save Hero Motion
                </button>
                <StatusChip s={status.heroMotion ?? { kind: 'idle' }} />
              </div>

              <div className="adm-imgs">
                {IMAGE_SLOTS.map((slot) => {
                  const fr = imageFrames[slot.key] ?? DEFAULT_FRAME;
                  return (
                    <div className="adm-img" key={slot.key}>
                      {images[slot.key] ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={images[slot.key]}
                          alt={slot.label}
                          style={{
                            objectPosition: `${fr.posX}% ${fr.posY}%`,
                            objectFit: fr.fit,
                            transform: fr.zoom !== 1 ? `scale(${fr.zoom})` : undefined,
                          }}
                        />
                      ) : (
                        <div className="adm-img-empty">No image set</div>
                      )}
                      <div className="adm-img-meta">
                        <b>{slot.label}</b>
                        <span>{slot.hint}</span>
                        <label className="adm-upload">
                          {status[slot.key]?.kind === 'saving' ? 'Uploading…' : 'Replace image'}
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) upload(slot.key, f);
                              e.target.value = '';
                            }}
                          />
                        </label>
                        <FrameControls frame={fr} onChange={(next) => updateSlotFrame(slot.key, next)} />
                        <StatusChip s={status[slot.key] ?? { kind: 'idle' }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="adm-actions">
                <button className="btn btn-red" onClick={() => save('imageFrames', { imageFrames })} type="button">
                  Save Framing &amp; Sizing
                </button>
                <StatusChip s={status.imageFrames ?? { kind: 'idle' }} />
              </div>
            </section>
          )}

          {tab === 'social' && (
            <section className="adm-blk">
              <div className="pk-blk-head">
                <span className="pk-blk-n">06</span>
                <span className="pk-blk-l">Instagram Reels &amp; Streaming Links</span>
              </div>

              {reels.map((url, i) => (
                <div key={i}>
                  <label className="adm-label">Reel {i + 1}</label>
                  <input
                    className="adm-input"
                    placeholder="https://www.instagram.com/reel/…"
                    value={url}
                    onChange={(e) => {
                      const next = [...reels];
                      next[i] = e.target.value;
                      setReels(next);
                    }}
                  />
                </div>
              ))}
              <div className="adm-actions">
                <button className="btn btn-red" onClick={() => save('reels', { reels })} type="button">
                  Save Reels
                </button>
                <StatusChip s={status.reels ?? { kind: 'idle' }} />
              </div>

              <div style={{ marginTop: 28 }}>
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
                  <button className="btn btn-red" onClick={() => save('links', { links: linkVals })} type="button">
                    Save Links
                  </button>
                  <StatusChip s={status.links ?? { kind: 'idle' }} />
                </div>
              </div>
            </section>
          )}

          {tab === 'press' && (
            <section className="adm-blk">
              <div className="pk-blk-head">
                <span className="pk-blk-n">07</span>
                <span className="pk-blk-l">Press Bios &amp; Manager Contact</span>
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
                    rows={key === 'bioFull' ? 5 : 3}
                    value={text[key]}
                    onChange={(e) => setText({ ...text, [key]: e.target.value })}
                  />
                </div>
              ))}
              <div className="adm-actions">
                <button className="btn btn-red" onClick={() => save('bios', { text })} type="button">
                  Save Bios
                </button>
                <StatusChip s={status.bios ?? { kind: 'idle' }} />
              </div>

              <div style={{ marginTop: 28 }}>
                <label className="adm-label">Manager name</label>
                <input
                  className="adm-input"
                  value={contact.managerName}
                  onChange={(e) => setContact({ ...contact, managerName: e.target.value })}
                />
                <label className="adm-label">Phone</label>
                <input className="adm-input" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} />
                <label className="adm-label">Email</label>
                <input className="adm-input" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
                <div className="adm-actions">
                  <button className="btn btn-red" onClick={() => save('contact', { contact })} type="button">
                    Save Contact
                  </button>
                  <StatusChip s={status.contact ?? { kind: 'idle' }} />
                </div>
              </div>
            </section>
          )}

          {tab === 'seo' && (
            <SeoAdminTab
              seo={seo}
              onChange={setSeo}
              onSave={() => save('seo', { seo })}
              saveStatus={status.seo ?? { kind: 'idle' }}
              seoStatus={seoStatus}
              onRefreshAudit={refreshSeoAudit}
              refreshing={seoRefreshing}
            />
          )}
        </div>
      </div>

      {/* RIGHT LIVE PREVIEW */}
      <div className="adm-preview">
        <div className="adm-preview-bar">
          <span>Live Preview · {previewDims.label}</span>
          <div className="adm-preview-btns">
            <button
              type="button"
              className={`pk-btn${viewport === 'bigscreen' ? ' red' : ''}`}
              onClick={() => setViewport('bigscreen')}
            >
              Big Screen
            </button>
            <button
              type="button"
              className={`pk-btn${viewport === 'laptop' ? ' red' : ''}`}
              onClick={() => setViewport('laptop')}
            >
              Laptop
            </button>
            <button
              type="button"
              className={`pk-btn${viewport === 'tablet' ? ' red' : ''}`}
              onClick={() => setViewport('tablet')}
            >
              Tablet
            </button>
            <button
              type="button"
              className={`pk-btn${viewport === 'mobile' ? ' red' : ''}`}
              onClick={() => setViewport('mobile')}
            >
              Phone
            </button>
            <button type="button" className="pk-btn" onClick={refreshPreview}>
              ↻ Refresh
            </button>
          </div>
        </div>
        <div ref={previewWrapRef} className={`adm-iframe-wrap ${viewport}`}>
          <div
            className="adm-device-sizer"
            style={{
              width: Math.round(previewDims.w * scale),
              height: Math.round(previewDims.h * scale),
            }}
          >
            <div
              className="adm-device-frame"
              style={{
                width: previewDims.w,
                height: previewDims.h,
                transform: `scale(${scale})`,
              }}
            >
              <iframe ref={iframeRef} src="/" title="Live site preview" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
