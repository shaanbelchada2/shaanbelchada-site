'use client';

import { useState } from 'react';
import type { PhotoCategory, PhotoItem } from '@/lib/cmsTypes';

export default function PhotosGallery({ categories }: { categories: PhotoCategory[] }) {
  const [filter, setFilter] = useState<string>('all');
  const [lightbox, setLightbox] = useState<PhotoItem | null>(null);

  const visible = filter === 'all' ? categories : categories.filter((c) => c.id === filter);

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
          Studio sessions, live performances, and press photography — organized by collection.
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
              <span className="photo-cat-count">{cat.photos.length} photos</span>
            </div>

            {cat.photos.length === 0 ? (
              <div className="photo-empty">No photos in this collection yet. Add them in /admin.</div>
            ) : (
              <div className="photo-grid">
                {cat.photos.map((ph) => (
                  <button
                    type="button"
                    className="photo-card"
                    key={ph.id}
                    onClick={() => setLightbox(ph)}
                    data-cursor="VIEW"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ph.url}
                      alt={ph.caption || cat.title}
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
                ))}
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
            <img src={lightbox.url} alt={lightbox.caption || 'Photo'} />
            {lightbox.caption && <p>{lightbox.caption}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
