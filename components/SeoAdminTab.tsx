'use client';

import { useState } from 'react';
import { DEFAULT_SEO, type SiteSeo } from '@/lib/cmsTypes';
import type { SeoStatusSnapshot } from '@/lib/seo';

type SaveStatus = { kind: 'idle' | 'saving' | 'ok' | 'err'; msg?: string };

function extractVerificationToken(raw: string): string {
  const trimmed = raw.trim();
  const match = /content=["']([^"']+)["']/i.exec(trimmed);
  return match ? match[1].trim() : trimmed;
}

function CharBadge({ len, min, max }: { len: number; min: number; max: number }) {
  const ok = len >= min && len <= max;
  const near = len >= min - 12 && len <= max + 15;
  const cls = ok ? 'seo-char ok' : near ? 'seo-char warn' : 'seo-char err';
  return (
    <span className={cls}>
      {len} chars {ok ? '· Optimal' : `(aim ${min}–${max})`}
    </span>
  );
}

function formatTs(iso?: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

function triggerLabel(t: string): string {
  if (t === 'scheduled') return 'Periodic Auto-Update';
  if (t === 'cms-save') return 'Admin Save';
  if (t === 'manual') return 'Manual Audit';
  return 'Server Startup';
}

export default function SeoAdminTab({
  seo,
  onChange,
  onSave,
  saveStatus,
  seoStatus,
  onRefreshAudit,
  refreshing,
}: {
  seo: SiteSeo;
  onChange: (next: SiteSeo) => void;
  onSave: () => void;
  saveStatus: SaveStatus;
  seoStatus: SeoStatusSnapshot;
  onRefreshAudit: () => void;
  refreshing: boolean;
}) {
  const [serpPage, setSerpPage] = useState<'home' | 'press' | 'photos'>('home');

  const pressFullTitle = `${seo.pressKitTitle} | Shaan Belchada`;
  const photosFullTitle = `${seo.photosTitle} | Shaan Belchada`;

  const serp =
    serpPage === 'home'
      ? {
          crumb: 'https://www.shaanbelchada.com',
          title: seo.homeTitle,
          desc: seo.homeDescription,
          pills: ['MusicGroup', '3 MusicAlbums', 'Monster Inside (IFP Winner)', 'YouTube VideoObjects'],
        }
      : serpPage === 'press'
        ? {
            crumb: 'https://www.shaanbelchada.com › press-kit',
            title: pressFullTitle,
            desc: seo.pressKitDescription,
            pills: ['ProfilePage', 'Official EPK PDF', 'Press Contacts', 'BreadcrumbList'],
          }
        : {
            crumb: 'https://www.shaanbelchada.com › photos',
            title: photosFullTitle,
            desc: seo.photosDescription,
            pills: ['ImageGallery', `${seoStatus.metrics.galleryPhotos} High-Res Photos`, 'Google Images Sitemap'],
          };

  const keywordCount = seo.keywords
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean).length;

  const scoreTone = seoStatus.score >= 92 ? 'ok' : seoStatus.score >= 75 ? 'warn' : 'err';

  return (
    <section className="adm-blk">
      <div className="pk-blk-head">
        <span className="pk-blk-n">08</span>
        <span className="pk-blk-l">SEO Configuration, Google Search &amp; Periodic Tracker</span>
      </div>

      {/* LIVE HEALTH SCORE & PERIODIC TRACKER */}
      <div className="seo-dash-card">
        <div className="seo-dash-top">
          <div className="seo-score-wrap">
            <div className={`seo-score-ring ${scoreTone}`}>
              <b>{seoStatus.score}</b>
              <span>/ 100</span>
            </div>
            <div>
              <div className="seo-grade-row">
                <strong className="display" style={{ fontSize: 18 }}>
                  SEO Health: {seoStatus.grade}
                </strong>
                <span className={`seo-env-pill ${seoStatus.environment}`}>
                  {seoStatus.indexingStatus}
                </span>
              </div>
              <p className="seo-sub-note">
                Automatic refresh runs every <b>{seo.refreshIntervalHours}h</b> (plus instantly on every Admin save) —
                syncing live YouTube videos, dynamic <code>sitemap.xml</code> timestamps, and <code>schema.org</code>{' '}
                rich results.
              </p>
            </div>
          </div>

          <div className="seo-dash-btns">
            <button
              type="button"
              className="btn btn-red"
              disabled={refreshing}
              onClick={onRefreshAudit}
            >
              {refreshing ? 'Auditing & Syncing…' : '↻ Run SEO Refresh Now'}
            </button>
            <div className="seo-quick-links">
              <a className="pk-btn" href="/sitemap.xml" target="_blank" rel="noopener">
                sitemap.xml ↗
              </a>
              <a className="pk-btn" href="/robots.txt" target="_blank" rel="noopener">
                robots.txt ↗
              </a>
            </div>
          </div>
        </div>

        <div className="seo-kpi-grid">
          <div className="seo-kpi">
            <span>Indexed Routes</span>
            <b>{seoStatus.metrics.pagesIndexed} Pages</b>
            <i>/, /press-kit, /photos</i>
          </div>
          <div className="seo-kpi">
            <span>Sitemap Images</span>
            <b>{seoStatus.metrics.sitemapImages} Images</b>
            <i>Covers, portraits &amp; gallery</i>
          </div>
          <div className="seo-kpi">
            <span>Schema.org Graph</span>
            <b>{seoStatus.metrics.schemaEntities} Entities</b>
            <i>Artist, Albums, Tracks, Videos</i>
          </div>
          <div className="seo-kpi">
            <span>Image Alt Coverage</span>
            <b>{seoStatus.metrics.galleryAltCoveragePct}%</b>
            <i>{seoStatus.metrics.galleryPhotos} gallery photos tagged</i>
          </div>
          <div className="seo-kpi">
            <span>YouTube Video Sync</span>
            <b>{seoStatus.youtubeFeed.count} Videos</b>
            <i>{seoStatus.youtubeFeed.ok ? 'Live RSS Connected' : 'Fallback Snapshot'}</i>
          </div>
          <div className="seo-kpi">
            <span>Periodic Runs</span>
            <b>{seoStatus.totalRuns} Runs</b>
            <i>{triggerLabel(seoStatus.lastTrigger)}</i>
          </div>
        </div>

        <div className="seo-timing-bar">
          <span>
            <b>Last Checked:</b> {formatTs(seoStatus.lastRunAt)}
          </span>
          <span>
            <b>Next Auto-Refresh:</b> {formatTs(seoStatus.nextRunAt)}
          </span>
          <span>
            <b>IndexNow Ping:</b> {seoStatus.indexNow.lastResult}
          </span>
        </div>
      </div>

      {/* GOOGLE SEARCH SNIPPET LIVE PREVIEW */}
      <div className="seo-serp-box">
        <div className="adm-label-row" style={{ marginBottom: 10 }}>
          <span className="adm-label" style={{ margin: 0 }}>
            Google Search Result Preview (Live)
          </span>
          <div className="adm-sec-btns">
            <button
              type="button"
              className={`pk-btn${serpPage === 'home' ? ' red' : ''}`}
              onClick={() => setSerpPage('home')}
            >
              Homepage
            </button>
            <button
              type="button"
              className={`pk-btn${serpPage === 'press' ? ' red' : ''}`}
              onClick={() => setSerpPage('press')}
            >
              Press Kit
            </button>
            <button
              type="button"
              className={`pk-btn${serpPage === 'photos' ? ' red' : ''}`}
              onClick={() => setSerpPage('photos')}
            >
              Photos
            </button>
          </div>
        </div>

        <div className="seo-serp-card">
          <div className="seo-serp-site">
            <span className="seo-serp-fav">SB</span>
            <div>
              <div className="seo-serp-name">Shaan Belchada</div>
              <div className="seo-serp-url">{serp.crumb}</div>
            </div>
          </div>
          <div className="seo-serp-title">
            {serp.title.length > 64 ? `${serp.title.slice(0, 62)}…` : serp.title}
          </div>
          <div className="seo-serp-desc">
            {serp.desc.length > 164 ? `${serp.desc.slice(0, 162)}…` : serp.desc}
          </div>
          <div className="seo-serp-pills">
            {serp.pills.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
        </div>
      </div>

      {/* PERIODIC SCHEDULE & METADATA CONTROLS */}
      <div className="adm-release-card" style={{ marginTop: 18 }}>
        <div className="adm-label-row" style={{ marginBottom: 10 }}>
          <b className="display" style={{ fontSize: 16 }}>
            Periodic Update Schedule &amp; Search Metadata
          </b>
          <button
            type="button"
            className="pk-btn"
            onClick={() => onChange({ ...DEFAULT_SEO })}
          >
            Reset Optimal Defaults
          </button>
        </div>

        <div className="adm-two-col" style={{ marginBottom: 12 }}>
          <div>
            <label className="adm-label">Periodic SEO Auto-Refresh Interval</label>
            <select
              className="adm-input"
              value={seo.refreshIntervalHours}
              onChange={(e) => onChange({ ...seo, refreshIntervalHours: Number(e.target.value) })}
            >
              <option value={1}>Every 1 hour</option>
              <option value={6}>Every 6 hours (Recommended)</option>
              <option value={12}>Every 12 hours</option>
              <option value={24}>Every 24 hours (Daily)</option>
            </select>
          </div>
          <div>
            <label className="adm-label">Search Engine Instant Ping (IndexNow)</label>
            <label className="seo-toggle-row">
              <input
                type="checkbox"
                checked={seo.indexNowEnabled}
                onChange={(e) => onChange({ ...seo, indexNowEnabled: e.target.checked })}
              />
              <span>Auto-notify search crawlers on Production updates</span>
            </label>
          </div>
        </div>

        {/* HOMEPAGE */}
        <div className="adm-label-row">
          <label className="adm-label">Homepage Search Title (/)</label>
          <CharBadge len={seo.homeTitle.length} min={45} max={62} />
        </div>
        <input
          className="adm-input"
          value={seo.homeTitle}
          onChange={(e) => onChange({ ...seo, homeTitle: e.target.value })}
        />

        <div className="adm-label-row">
          <label className="adm-label">Homepage Meta Description (/)</label>
          <CharBadge len={seo.homeDescription.length} min={120} max={162} />
        </div>
        <textarea
          className="adm-input"
          rows={3}
          value={seo.homeDescription}
          onChange={(e) => onChange({ ...seo, homeDescription: e.target.value })}
        />

        {/* PRESS KIT */}
        <div className="adm-label-row">
          <label className="adm-label">Press Kit Title (/press-kit · appends &ldquo;| Shaan Belchada&rdquo;)</label>
          <CharBadge len={pressFullTitle.length} min={42} max={65} />
        </div>
        <input
          className="adm-input"
          value={seo.pressKitTitle}
          onChange={(e) => onChange({ ...seo, pressKitTitle: e.target.value })}
        />

        <div className="adm-label-row">
          <label className="adm-label">Press Kit Meta Description (/press-kit)</label>
          <CharBadge len={seo.pressKitDescription.length} min={120} max={162} />
        </div>
        <textarea
          className="adm-input"
          rows={2}
          value={seo.pressKitDescription}
          onChange={(e) => onChange({ ...seo, pressKitDescription: e.target.value })}
        />

        {/* PHOTOS */}
        <div className="adm-label-row">
          <label className="adm-label">Photos Title (/photos · appends &ldquo;| Shaan Belchada&rdquo;)</label>
          <CharBadge len={photosFullTitle.length} min={42} max={65} />
        </div>
        <input
          className="adm-input"
          value={seo.photosTitle}
          onChange={(e) => onChange({ ...seo, photosTitle: e.target.value })}
        />

        <div className="adm-label-row">
          <label className="adm-label">Photos Meta Description (/photos)</label>
          <CharBadge len={seo.photosDescription.length} min={115} max={162} />
        </div>
        <textarea
          className="adm-input"
          rows={2}
          value={seo.photosDescription}
          onChange={(e) => onChange({ ...seo, photosDescription: e.target.value })}
        />

        {/* KEYWORDS */}
        <div className="adm-label-row">
          <label className="adm-label">Target Search Keywords (comma-separated)</label>
          <span className="seo-char ok">{keywordCount} keywords</span>
        </div>
        <textarea
          className="adm-input"
          rows={3}
          value={seo.keywords}
          onChange={(e) => onChange({ ...seo, keywords: e.target.value })}
        />

        {/* VERIFICATION CODES */}
        <div className="adm-two-col">
          <div>
            <label className="adm-label">Google Search Console Verification</label>
            <input
              className="adm-input"
              placeholder="Paste verification code or meta tag (optional)"
              value={seo.googleSiteVerification}
              onChange={(e) =>
                onChange({ ...seo, googleSiteVerification: extractVerificationToken(e.target.value) })
              }
            />
          </div>
          <div>
            <label className="adm-label">Bing Webmaster Verification</label>
            <input
              className="adm-input"
              placeholder="Paste msvalidate.01 code (optional)"
              value={seo.bingSiteVerification}
              onChange={(e) =>
                onChange({ ...seo, bingSiteVerification: extractVerificationToken(e.target.value) })
              }
            />
          </div>
        </div>

        <div className="adm-actions">
          <button className="btn btn-red" type="button" onClick={onSave}>
            Save SEO Configuration
          </button>
          {saveStatus.kind !== 'idle' && (
            <span
              className={
                saveStatus.kind === 'ok'
                  ? 'adm-status ok'
                  : saveStatus.kind === 'err'
                    ? 'adm-status err'
                    : 'adm-status'
              }
            >
              {saveStatus.kind === 'saving'
                ? 'Saving & Auditing…'
                : saveStatus.kind === 'ok'
                  ? 'Saved ✓ SEO & Sitemap Updated'
                  : `Error: ${saveStatus.msg}`}
            </span>
          )}
        </div>
      </div>

      {/* 12-POINT AUTOMATED SEO CHECKLIST */}
      <div className="adm-release-card" style={{ marginTop: 18 }}>
        <div className="adm-label-row" style={{ marginBottom: 12 }}>
          <b className="display" style={{ fontSize: 16 }}>
            12-Point Google Search &amp; Content SEO Audit
          </b>
          <span className="seo-char ok">
            {seoStatus.checks.filter((c) => c.status === 'pass').length}/{seoStatus.checks.length} Passing
          </span>
        </div>

        <div className="seo-check-list">
          {seoStatus.checks.map((chk) => (
            <div className={`seo-check-row ${chk.status}`} key={chk.id}>
              <span className={`seo-check-ico ${chk.status}`}>
                {chk.status === 'pass' ? '✓' : chk.status === 'warn' ? '!' : '✕'}
              </span>
              <div className="seo-check-body">
                <div className="seo-check-head">
                  <b>{chk.label}</b>
                  <span className="seo-cat-tag">{chk.category}</span>
                </div>
                <p>{chk.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PERIODIC UPDATE & TRACKING HISTORY */}
      <div className="adm-release-card" style={{ marginTop: 18 }}>
        <div className="adm-label-row" style={{ marginBottom: 12 }}>
          <b className="display" style={{ fontSize: 16 }}>
            Periodic SEO Update &amp; Audit Log
          </b>
          <span style={{ fontSize: 11, color: 'var(--ash)' }}>
            Last {seoStatus.history.length} runs
          </span>
        </div>

        <div className="seo-hist-list">
          {seoStatus.history.map((h, idx) => (
            <div className="seo-hist-row" key={`${h.runAt}-${idx}`}>
              <div>
                <b>{formatTs(h.runAt)}</b>
                <span className="seo-hist-trig">{triggerLabel(h.trigger)}</span>
              </div>
              <div className="seo-hist-meta">
                <span>Score: <b>{h.score}/100</b></span>
                <span>{h.sitemapImages} images</span>
                <span>{h.youtubeVideos} videos</span>
                <span className="seo-hist-ping">{h.indexNowResult}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
