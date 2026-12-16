import { useMemo, useState } from 'react';
import AtoZGuide from './components/AtoZGuide';
import DetailModal from './components/DetailModal';
import {
  CATEGORIES,
  DIRECTORY_ITEMS,
  PRICING_PLANS,
  STUDIO_CONFIG,
} from './data/directoryData';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeItem, setActiveItem] = useState(null);

  const [businessName, setBusinessName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [businessType, setBusinessType] = useState('Doctors & Hospitals');
  const [selectedPlan, setSelectedPlan] = useState('Starter Website (₹4,999)');
  const [enquiryStatus, setEnquiryStatus] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return DIRECTORY_ITEMS.filter((item) => {
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.area.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchTerm]);

  const scrollToEnquiry = (planName) => {
    if (planName) setSelectedPlan(planName);
    document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBuildSimilar = (item) => {
    setActiveItem(null);
    setBusinessType(item.categoryLabel);
    scrollToEnquiry(`Similar to ${item.name}`);
  };

  const handleWhatsAppSubmit = (event) => {
    event.preventDefault();
    const message = [
      `Hello ${STUDIO_CONFIG.brandName}!`,
      `Business / Project: ${businessName}`,
      `Category: ${businessType}`,
      `Package Interest: ${selectedPlan}`,
      `Mobile: ${ownerPhone}`,
    ].join('\n');
    setEnquiryStatus('whatsapp');
    window.open(
      `https://wa.me/91${STUDIO_CONFIG.phone}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const handleEmailOrZoho = (event) => {
    const form = event.currentTarget.form;
    if (form && !form.reportValidity()) return;

    if (STUDIO_CONFIG.zohoFormUrl) {
      setEnquiryStatus('zoho');
      window.open(STUDIO_CONFIG.zohoFormUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    const subject = `Website / Listing Enquiry — ${businessName}`;
    const body = [
      `Hello ${STUDIO_CONFIG.brandName},`,
      '',
      `Business Name: ${businessName}`,
      `Category: ${businessType}`,
      `Package: ${selectedPlan}`,
      `Phone: ${ownerPhone}`,
    ].join('\n');
    setEnquiryStatus('email');
    window.location.href = `mailto:${STUDIO_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="site-shell">
      <div className="top-bar">
        <span>
          <strong>{STUDIO_CONFIG.region}</strong> · Local Business Hub & Mobile-First Web Studio
        </span>
        <a href="#enquiry">List your business free →</a>
      </div>

      <header className="site-header">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">A</span>
          <span>
            <strong>{STUDIO_CONFIG.brandName}</strong>
            <small>CRDA DIGITAL HUB</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#directory">Directory</a>
          <a href="#pricing">Packages</a>
          <a href="#atoz-guide">A–Z Guide</a>
          <a href="#enquiry">Contact</a>
        </nav>

        <div className="header-cta">
          <a className="phone-pill" href={`tel:+91${STUDIO_CONFIG.phone}`}>
            ☎ +91 {STUDIO_CONFIG.phone}
          </a>
          <button type="button" className="btn-primary" onClick={() => scrollToEnquiry()}>
            Free Demo
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="section-container hero-grid">
            <div className="hero-copy">
              <span className="hero-tag">AMARAVATI · GUNTUR · VIJAYAWADA</span>
              <h1>
                CRDA’s Local Business Hub &amp; <em>48-Hour Web Studio.</em>
              </h1>
              <p>
                Explore verified hospitals, real estate ventures, shopping malls, and coaching centers
                across Amaravati—or launch your own fast, mobile-first website starting at{' '}
                <strong>₹4,999</strong>.
              </p>
              <div className="hero-actions">
                <a className="btn-primary" href="#directory">
                  Explore Local Directory ↓
                </a>
                <a
                  className="btn-outline"
                  href={`https://wa.me/91${STUDIO_CONFIG.phone}?text=${encodeURIComponent('Hi! I want a website demo for my business.')}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  💬 WhatsApp {STUDIO_CONFIG.phone}
                </a>
              </div>
            </div>

            <div className="hero-panel">
              <div className="panel-row">
                <span>01</span>
                <div>
                  <strong>Hospitals &amp; Doctors</strong>
                  <small>OPD timings, departments &amp; WhatsApp booking</small>
                </div>
              </div>
              <div className="panel-row">
                <span>02</span>
                <div>
                  <strong>Real Estate &amp; Plots</strong>
                  <small>CRDA layouts, EMI calculator &amp; site-visit leads</small>
                </div>
              </div>
              <div className="panel-row">
                <span>03</span>
                <div>
                  <strong>Shopping Malls &amp; Retail</strong>
                  <small>Floor guides, festive offers &amp; store directions</small>
                </div>
              </div>
              <div className="panel-footer">
                <span>Zero server bloat · Cloudflare Edge Ready</span>
                <button type="button" onClick={() => scrollToEnquiry()}>
                  Build Yours →
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="directory-section" id="directory">
          <div className="section-container">
            <div className="section-head">
              <div>
                <span className="kicker">INTERACTIVE CRDA DIRECTORY</span>
                <h2>
                  Explore businesses &amp; <em>live website demos.</em>
                </h2>
              </div>
              <div className="search-wrap">
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search hospital, Amaravati plots, mall..."
                  aria-label="Search local directory"
                />
              </div>
            </div>

            <div className="category-tabs" role="tablist" aria-label="Business categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  className={selectedCategory === cat.id ? 'tab-active' : ''}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="directory-grid">
              {filteredItems.map((item) => (
                <article className="dir-card" key={item.id}>
                  <div className="dir-thumb">
                    <img src={item.image} alt={item.name} loading="lazy" />
                    <span className="dir-badge">{item.badge}</span>
                  </div>
                  <div className="dir-body">
                    <span className="dir-cat">{item.categoryLabel}</span>
                    <h3>{item.name}</h3>
                    <p className="dir-area">⌖ {item.area}</p>
                    <p className="dir-summary">{item.summary}</p>
                    <div className="dir-chips">
                      {item.highlights.map((h) => (
                        <span key={h}>{h}</span>
                      ))}
                    </div>
                    <div className="dir-actions">
                      <button
                        type="button"
                        className="btn-card"
                        onClick={() => setActiveItem(item)}
                      >
                        View Full Details →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredItems.length === 0 && (
              <div className="empty-state">
                No listings matched “{searchTerm}”.{' '}
                <button type="button" onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}>
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="pricing-section" id="pricing">
          <div className="section-container">
            <div className="section-head">
              <div>
                <span className="kicker">AFFORDABLE WEBSITE PACKAGES</span>
                <h2>
                  Transparent pricing. <em>Pay after live preview.</em>
                </h2>
              </div>
              <p>
                Built with React + Vite and deployed on Cloudflare’s global edge so your site loads
                in under 1 second on mobile 4G/5G.
              </p>
            </div>

            <div className="pricing-grid">
              {PRICING_PLANS.map((plan) => (
                <article
                  key={plan.name}
                  className={`price-card ${plan.featured ? 'price-featured' : ''}`}
                >
                  {plan.featured && <span className="popular-tag">MOST POPULAR</span>}
                  <h3>{plan.name}</h3>
                  <div className="price-amount">
                    <strong>{plan.price}</strong>
                    <span>{plan.period}</span>
                  </div>
                  <p>{plan.desc}</p>
                  <ul>
                    {plan.points.map((pt) => (
                      <li key={pt}>✓ {pt}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={plan.featured ? 'btn-primary full' : 'btn-outline-dark full'}
                    onClick={() => scrollToEnquiry(`${plan.name} (${plan.price})`)}
                  >
                    Choose {plan.name} →
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <AtoZGuide />

        <section className="enquiry-section" id="enquiry">
          <div className="section-container enquiry-grid">
            <div className="enquiry-info">
              <span className="kicker-light">GROW YOUR BUSINESS ONLINE</span>
              <h2>
                Get a free sample page for <em>your business.</em>
              </h2>
              <p>
                Own a hospital, clinic, real estate venture, or showroom in Amaravati, Guntur, or
                Vijayawada? Send your details—we’ll prepare a live mobile preview in 48 hours.
              </p>
              <div className="contact-cards">
                <a href={`tel:+91${STUDIO_CONFIG.phone}`}>
                  <span>☎</span>
                  <div>
                    <small>CALL OR WHATSAPP</small>
                    <strong>+91 {STUDIO_CONFIG.phone}</strong>
                  </div>
                </a>
                <a href={`mailto:${STUDIO_CONFIG.email}`}>
                  <span>✉</span>
                  <div>
                    <small>EMAIL / ZOHO ENQUIRY</small>
                    <strong>{STUDIO_CONFIG.email}</strong>
                  </div>
                </a>
              </div>
            </div>

            <form className="enquiry-form" onSubmit={handleWhatsAppSubmit}>
              <h3>Request Free Listing or Website</h3>
              <label htmlFor="biz-name">Business / Clinic / Venture Name</label>
              <input
                id="biz-name"
                required
                value={businessName}
                onChange={(e) => { setBusinessName(e.target.value); setEnquiryStatus(''); }}
                placeholder="e.g., Sunrise Dental or Amaravati Plots"
              />

              <label htmlFor="biz-phone">Your Mobile / WhatsApp Number</label>
              <input
                id="biz-phone"
                type="tel"
                required
                pattern="[0-9+() -]{8,18}"
                value={ownerPhone}
                onChange={(e) => { setOwnerPhone(e.target.value); setEnquiryStatus(''); }}
                placeholder="10-digit mobile number"
              />

              <div className="form-row">
                <div>
                  <label htmlFor="biz-cat">Category</label>
                  <select
                    id="biz-cat"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                  >
                    <option>Doctors &amp; Hospitals</option>
                    <option>Real Estate &amp; Plots</option>
                    <option>Shopping Malls &amp; Retail</option>
                    <option>Coaching &amp; Colleges</option>
                    <option>Other Local Business</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="biz-plan">Interest</label>
                  <select
                    id="biz-plan"
                    value={selectedPlan}
                    onChange={(e) => setSelectedPlan(e.target.value)}
                  >
                    <option>Free Directory Listing</option>
                    <option>Directory Pro (₹1,999/yr)</option>
                    <option>Starter Website (₹4,999)</option>
                    <option>Growth Partner (₹1,499/mo)</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn-primary full">
                Send via WhatsApp →
              </button>
              <button type="button" className="btn-email full" onClick={handleEmailOrZoho}>
                Send via Email / Zoho ✉
              </button>

              {enquiryStatus === 'whatsapp' && (
                <p className="status-msg" role="status">
                  WhatsApp message prepared for +91 {STUDIO_CONFIG.phone}. Tap Send to finish.
                </p>
              )}
              {enquiryStatus === 'email' && (
                <p className="status-msg" role="status">
                  Email draft opened for {STUDIO_CONFIG.email}.
                </p>
              )}
              {enquiryStatus === 'zoho' && (
                <p className="status-msg" role="status">
                  Zoho enquiry form opened in a new tab.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-container footer-inner">
          <div>
            <strong>{STUDIO_CONFIG.brandName}</strong>
            <p>{STUDIO_CONFIG.region} · Directory listings marked sample are for demonstration.</p>
          </div>
          <div className="footer-links">
            <a href={`tel:+91${STUDIO_CONFIG.phone}`}>+91 {STUDIO_CONFIG.phone}</a>
            <a href={`mailto:${STUDIO_CONFIG.email}`}>{STUDIO_CONFIG.email}</a>
          </div>
        </div>
      </footer>

      <div className="mobile-sticky">
        <a href={`tel:+91${STUDIO_CONFIG.phone}`}>☎ Call {STUDIO_CONFIG.phone}</a>
        <button type="button" onClick={() => scrollToEnquiry()}>
          💬 Free Demo
        </button>
      </div>

      <DetailModal
        item={activeItem}
        onClose={() => setActiveItem(null)}
        onBuildSimilar={handleBuildSimilar}
      />
    </div>
  );
}
