import { pressAssets } from '@/lib/content';

export default function Press() {
  return (
    <section id="press" className="press-band-dark">
      <div className="wrap">
        <div className="chapter">
          <span className="chapter-n">05</span>
          <span className="chapter-l">For Press &amp; Media</span>
        </div>
        <h2 className="h2 display" data-scrub="up">
          Electronic <em>Press Kit</em>
        </h2>

        <div className="epk-showcase-card">
          <div className="epk-sc-copy">
            <span className="epk-sc-kicker">2026 Official EPK · Web &amp; Print PDF</span>
            <h3 className="display epk-sc-title">Everything journalists, promoters &amp; collaborators need.</h3>
            <p>
              Approved biographies, full discography and tracklists, high-resolution press photography, brand marks,
              streaming links, and direct management contact.
            </p>
            <div className="kit-actions" style={{ marginTop: 22 }}>
              <a className="btn btn-red" href="/press-kit" data-cursor="OPEN">
                Open Press Kit →
              </a>
              <a className="btn btn-ghost" href="/press/Shaan-Belchada-Press-Kit.pdf" download data-cursor="PDF">
                Download PDF ↓
              </a>
            </div>
          </div>

          <div className="epk-sc-assets">
            {pressAssets.slice(0, 4).map((a) => (
              <a className="epk-dl-chip" key={a.name} href={a.file} download>
                <div>
                  <b>{a.name}</b>
                  <span>{a.spec}</span>
                </div>
                <i>↓</i>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
