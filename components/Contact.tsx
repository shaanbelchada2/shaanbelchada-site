import { contact as base, artist } from '@/lib/content';
import type { SiteContact, SiteLinks } from '@/lib/cms';

export default function Contact({ contact: c, links }: { contact: SiteContact; links: SiteLinks }) {
  const phoneHref = `tel:${c.phone.replace(/[^+\d]/g, '')}`;
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div className="chapter rv">
          <span className="chapter-n">08</span>
          <span className="chapter-l">Get In Touch</span>
        </div>
        <div className="contact-grid">
          <div className="rv">
            <h2 className="contact-h display">
              Bookings, collabs &amp; <em>press enquiries</em>
            </h2>
            <p className="contact-note">
              Based in {artist.city} — available for global projects, sessions, features and media. All enquiries go through
              artist management.
            </p>
            <div className="contact-ctas">
              <a className="btn btn-red" href={phoneHref}>
                Call / WhatsApp
              </a>
              <a className="btn btn-ghost" href={`mailto:${c.email}`}>
                Email
              </a>
            </div>
          </div>
          <div className="mgr rv">
            <div className="mgr-l">{base.managerRole}</div>
            <div className="mgr-n">{c.managerName}</div>
            <div className="mgr-row">
              <span className="mgr-k">Phone / WhatsApp</span>
              <span className="mgr-v">
                <a href={phoneHref}>{c.phone}</a>
              </span>
            </div>
            <div className="mgr-row">
              <span className="mgr-k">Management Email</span>
              <span className="mgr-v">
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </span>
            </div>
            <div className="mgr-row">
              <span className="mgr-k">Bookings &amp; General</span>
              <span className="mgr-v" style={{ fontSize: 15 }}>
                <a href={`mailto:${base.bookingsEmail}`}>{base.bookingsEmail}</a>
                {' · '}
                <a href={`mailto:${base.generalEmail}`}>{base.generalEmail}</a>
              </span>
            </div>
            <div className="mgr-row">
              <span className="mgr-k">Instagram DM</span>
              <span className="mgr-v">
                <a href={links.instagram} target="_blank" rel="noopener">
                  {base.instagramDm}
                </a>
              </span>
            </div>
            <div className="mgr-scope">{base.scope}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
