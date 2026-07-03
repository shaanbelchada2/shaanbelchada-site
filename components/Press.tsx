import { bios, pressAssets, links } from '@/lib/content';
import CopyButton from './CopyButton';

export default function Press() {
  return (
    <section id="press" className="press-band">
      <div className="wrap">
        <div className="chapter rv">
          <span className="chapter-n" style={{ color: 'var(--red)' }}>
            07
          </span>
          <span className="chapter-l">For Press &amp; Media</span>
        </div>
        <h2 className="h2 display rv">
          Ready-to-use <em>press kit</em>
        </h2>
        <p className="press-intro rv">
          Approved boilerplate and assets for listings, features and announcements — copy a bio, download a logo or photo,
          or grab the full press kit as a PDF.
        </p>

        <div className="press-grid">
          <div className="press-card rv">
            <div className="press-head">
              <span className="press-label">Short Bio · One Line</span>
              <CopyButton text={bios.short} />
            </div>
            <p className="press-body">{bios.short}</p>
          </div>

          <div className="press-card rv">
            <div className="press-head">
              <span className="press-label">Full Bio · ~100 Words</span>
              <CopyButton text={bios.full} />
            </div>
            <p className="press-body">{bios.full}</p>
          </div>

          <div className="press-card rv">
            <div className="press-head">
              <span className="press-label">Caption Bio · Social / Programmes</span>
              <CopyButton text={bios.caption} />
            </div>
            <p className="press-body">{bios.caption}</p>
          </div>

          <div className="press-card rv" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="press-head">
              <span className="press-label">Download Assets</span>
            </div>
            <div className="assets-row" style={{ gridTemplateColumns: '1fr', gap: 8 }}>
              {pressAssets.slice(0, 5).map((a) => (
                <a className="achip" key={a.name} href={a.file} download>
                  <span className="achip-name">
                    {a.name} <span>↓</span>
                  </span>
                  <span className="achip-spec">{a.spec}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="kit-card rv">
            <div>
              <div className="kt">
                The full <em>press kit</em>
              </div>
              <p>
                Complete EPK — biography, discography with track lists, quick facts, approved photos &amp; logos, streaming
                links and contact. Web page or print-ready PDF.
              </p>
            </div>
            <div className="kit-actions">
              <a className="btn btn-red" href="/press-kit">
                Open Press Kit →
              </a>
              <a className="btn btn-ghost" href="/press/Shaan-Belchada-Press-Kit.pdf" download>
                Download PDF ↓
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
