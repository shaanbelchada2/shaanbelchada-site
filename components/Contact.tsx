import { contact, artist } from '@/lib/content';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div className="chapter rv">
          <span className="chapter-n">09</span>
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
              <a className="btn btn-red" href={contact.phoneHref}>
                Call / WhatsApp
              </a>
              <a className="btn btn-ghost" href={`mailto:${contact.email}`}>
                Email
              </a>
            </div>
          </div>
          <div className="mgr rv">
            <div className="mgr-l">{contact.managerRole}</div>
            <div className="mgr-n">{contact.managerName}</div>
            <div className="mgr-row">
              <span className="mgr-k">Phone / WhatsApp</span>
              <span className="mgr-v">
                <a href={contact.phoneHref}>{contact.phone}</a>
              </span>
            </div>
            <div className="mgr-row">
              <span className="mgr-k">Email</span>
              <span className="mgr-v">
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </span>
            </div>
            <div className="mgr-row">
              <span className="mgr-k">Instagram DM</span>
              <span className="mgr-v">
                <a href="https://www.instagram.com/shaanbelchada.official/" target="_blank" rel="noopener">
                  {contact.instagramDm}
                </a>
              </span>
            </div>
            <div className="mgr-scope">{contact.scope}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
