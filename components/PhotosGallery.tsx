'use client';

import { useEffect, useState } from 'react';
import type { PhotoCategory, PhotoItem } from '@/lib/cmsTypes';

function getDownloadFilename(ph: PhotoItem, categoryTitle?: string): string {
  const cleanUrl = ph.url.split('?')[0];
  const extMatch = /\.([a-z0-9]{3,4})$/i.exec(cleanUrl);
  const ext = extMatch ? extMatch[1].toLowerCase() : 'jpg';
  const rawLabel =
    ph.caption || categoryTitle || cleanUrl.split('/').pop()?.replace(/\.[^.]+$/, '') || 'Photo';
  const slug = rawLabel
    .replace(/[—–]+/g, '-')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `Shaan-Belchada-${slug || 'Photo'}.${ext}`;
}

export default function PhotosGallery({ categories }: { categories: PhotoCategory[] }) {
  const [filter, setFilter] = useState<string>('all');
  const [lightbox, setLightbox] = useState<{ photo: PhotoItem; categoryTitle: string } | null>(null);

  const visible = filter === 'all' ? categories : categories.filter((c) => c.id === filter);

  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox]);

  return (
    <div className="photos-page">
      <header className="photos-hero wrap">
        <div className="chapter">
          <span className="chapter-n">Gallery</span>
          <span className="chapter-l">Photography</span>
        </div>
        <h1 className="h2 display" style={{ marginBottom: 18 }}>
          Behind the <em>sound</em>
        </h1>
        <p className="photos-lead">
          Official high-resolution studio sessions, stage performances, and press portraits of Bengaluru alternative metal
          singer-songwriter and multi-instrumentalist Shaan Belchada — organized by instrument with instant downloads.
        </p>

        <div className="photos-filters" role="tablist" aria-label="Filter photo categories">
          <button
            type="button"
            className={`pf-pill${filter === 'all' ? ' on' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({categories.reduce((sum, c) => sum + c.photos.length, 0)})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`pf-pill${filter === cat.id ? ' on' : ''}`}
              onClick={() => setFilter(cat.id)}
            >
              {cat.title} ({cat.photos.length})
            </button>
          ))}
        </div>
      </header>

      <div className="wrap photos-sections">
        {visible.map((cat) => (
          <section className="photo-cat" key={cat.id}>
            <div className="photo-cat-head">
              <div>
                <h2 className="display photo-cat-title">{cat.title}</h2>
                {cat.description && <p className="photo-cat-desc">{cat.description}</p>}
              </div>
              <span className="photo-cat-count">{cat.photos.length} photos · High-Res</span>
            </div>

            {cat.photos.length === 0 ? (
              <div className="photo-empty">No photos in this collection yet. Add them in /admin.</div>
            ) : (
              <div className="photo-grid">
                {cat.photos.map((ph) => {
                  const dlName = getDownloadFilename(ph, cat.title);
                  return (
                    <figure className="photo-card" key={ph.id}>
                      <button
                        type="button"
                        className="photo-card-trigger"
                        onClick={() => setLightbox({ photo: ph, categoryTitle: cat.title })}
                        data-cursor="VIEW"
                        aria-label={`View ${ph.caption || cat.title}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={ph.url}
                          alt={`Shaan Belchada — ${cat.title}${ph.caption ? `: ${ph.caption}` : ''}`}
                          loading="lazy"
                          style={
                            ph.frame
                              ? {
                                  objectPosition: `${ph.frame.posX}% ${ph.frame.posY}%`,
                                  objectFit: ph.frame.fit,
                                  transform: ph.frame.zoom !== 1 ? `scale(${ph.frame.zoom})` : undefined,
                                }
                              : undefined
                          }
                        />
                        {ph.caption && <span className="photo-cap">{ph.caption}</span>}
                      </button>

                      <a
                        className="photo-dl-btn"
                        href={ph.url}
                        download={dlName}
                        data-cursor="SAVE"
                        aria-label={`Download high-resolution ${ph.caption || cat.title}`}
                        title="Download full high-resolution photo"
                      >
                        <span>High-Res</span>
                        <i aria-hidden="true">↓</i>
                      </a>
                    </figure>
                  );
                })}
              </div>
            )}
          </section>
        ))}
      </div>

      {lightbox && (
        <div className="photo-lightbox" onClick={() => setLightbox(null)} role="dialog" aria-modal="true">
          <button type="button" className="photo-lb-close" onClick={() => setLightbox(null)} aria-label="Close">
            ✕
          </button>
          <div className="photo-lb-inner" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={lightbox.photo.url} alt={lightbox.photo.caption || lightbox.categoryTitle} />
            <div className="photo-lb-bar">
              <div className="photo-lb-meta">
                <b>{lightbox.photo.caption || lightbox.categoryTitle}</b>
                <span>Original High-Resolution File</span>
              </div>
              <a
                className="btn btn-red photo-lb-dl"
                href={lightbox.photo.url}
                download={getDownloadFilename(lightbox.photo, lightbox.categoryTitle)}
              >
                Download High-Res ↓
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
