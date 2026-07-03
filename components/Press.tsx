import { pressAssets } from '@/lib/content';

/**
 * Public Press & Media band — the FULL press kit (web page + PDF download).
 * Copy-paste boilerplate lives in the team admin at /admin.
 */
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
          The full <em>press kit</em>
        </h2>
        <p className="press-intro rv">
          Biography, discography with track lists, quick facts, approved photos &amp; logos, streaming links and management
          contact — as a web page or a print-ready PDF.
        </p>

        <div className="press-grid">
          <div className="kit-card rv" style={{ marginTop: 0 }}>
            <div>
              <div className="kt">
                Everything a journalist <em>needs</em>
              </div>
              <p>
                One link, one download — the complete, always-current electronic press kit for features, listings and
                announcements.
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

          <div className="assets-row rv">
            {pressAssets.slice(0, 3).map((a) => (
              <a className="achip" key={a.name} href={a.file} download>
                <span className="achip-name">
                  {a.name} <span>↓</span>
                </span>
                <span className="achip-spec">{a.spec}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
