import { ATOZ_STEPS } from '../data/directoryData';

export default function AtoZGuide() {
  return (
    <section className="atoz-section" id="atoz-guide">
      <div className="section-container">
        <div className="section-head">
          <div>
            <span className="kicker">A-TO-Z WEB DESIGN BLUEPRINT</span>
            <h2>
              How we build fast, affordable sites <em>that rank.</em>
            </h2>
          </div>
          <p>
            No bloated servers or hidden fees. Every business gets a clean React build hosted on
            Cloudflare’s global edge with WhatsApp & Zoho lead capture.
          </p>
        </div>

        <div className="atoz-grid">
          {ATOZ_STEPS.map((item) => (
            <article className="atoz-card" key={item.step}>
              <span className="atoz-pill">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>

        <div className="cloudflare-note">
          <div>
            <strong>Built Under Cloudflare Free Limits:</strong> Static code stays under ~300 KB
            (64 MiB limit), videos stream via YouTube Unlisted, and heavy client galleries connect to
            Cloudflare R2 (10 GB free/month, zero bandwidth cost).
          </div>
        </div>
      </div>
    </section>
  );
}
