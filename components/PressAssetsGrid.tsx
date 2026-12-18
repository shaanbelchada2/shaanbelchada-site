'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { LOGO_PACK_ZIP, logoPackVariants, pressAssets } from '@/lib/content';

type Props = {
  className: string;
  isHome?: boolean;
};

export default function PressAssetsGrid({ className, isHome = false }: Props) {
  const [open, setOpen] = useState(false);
  const [portalTarget, setPortalTarget] = useState<Element | null>(null);
  const visibleAssets = isHome ? pressAssets.filter((a) => !a.hideOnHome) : pressAssets;

  useEffect(() => {
    setPortalTarget(document.querySelector('.site-theme-root') ?? document.body);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <div className={className}>
        {visibleAssets.map((a) =>
          a.isLogoPack ? (
            <button
              key={a.name}
              type="button"
              className="epk-dl-chip epk-dl-chip-btn"
              onClick={() => setOpen(true)}
              data-cursor="OPEN"
              aria-haspopup="dialog"
              aria-expanded={open}
            >
              <div>
                <b>{a.name}</b>
                <span>{a.spec}</span>
              </div>
              <i aria-hidden="true">⊞</i>
            </button>
          ) : (
            <a className="epk-dl-chip" key={a.name} href={a.file} download>
              <div>
                <b>{a.name}</b>
                <span>{a.spec}</span>
              </div>
              <i aria-hidden="true">↓</i>
            </a>
          ),
        )}
      </div>

      {open &&
        portalTarget &&
        createPortal(
          <div
            className="logo-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="logo-pack-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setOpen(false);
            }}
          >
            <div className="logo-modal">
              <div className="logo-modal-head">
                <div>
                  <span className="logo-modal-kicker">Official Brand Identity · Media Kit</span>
                  <h3 id="logo-pack-modal-title" className="display logo-modal-title">
                    Logos &amp; Monograms
                  </h3>
                  <p className="logo-modal-sub">
                    All 4 official transparent PNG marks (500 × 500 px) for dark and light media placements.
                  </p>
                </div>
                <button
                  type="button"
                  className="logo-modal-close"
                  onClick={() => setOpen(false)}
                  aria-label="Close logo pack dialog"
                >
                  ✕
                </button>
              </div>

              <div className="logo-modal-grid">
                {logoPackVariants.map((v) => (
                  <div className="logo-variant-card" key={v.name}>
                    <div className={`logo-swatch ${v.swatch}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={v.file} alt={v.name} width={160} height={160} loading="eager" />
                    </div>
                    <div className="logo-variant-meta">
                      <div>
                        <b>{v.name}</b>
                        <span>{v.spec}</span>
                      </div>
                      <a
                        className="logo-variant-dl"
                        href={v.file}
                        download
                        aria-label={`Download ${v.name} PNG`}
                      >
                        PNG ↓
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="logo-modal-foot">
                <p className="logo-modal-note">
                  Transparent PNGs · Do not stretch, recolour, or alter proportions.
                </p>
                <a
                  className="btn btn-red logo-zip-btn"
                  href={LOGO_PACK_ZIP}
                  download="Shaan-Belchada-Logo-Pack.zip"
                >
                  Download All as ZIP (4 PNGs) ↓
                </a>
              </div>
            </div>
          </div>,
          portalTarget,
        )}
    </>
  );
}
