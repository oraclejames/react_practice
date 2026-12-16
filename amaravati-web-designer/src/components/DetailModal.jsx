import { useState } from 'react';
import { STUDIO_CONFIG } from '../data/directoryData';

export default function DetailModal({ item, onClose, onBuildSimilar }) {
  const [loanLakhs, setLoanLakhs] = useState(item?.details?.basePriceLakhs || 25);
  const [years, setYears] = useState(15);
  const [rate] = useState(8.75);
  const [selectedDept, setSelectedDept] = useState('');
  const [patientName, setPatientName] = useState('');
  const [opdSlot, setOpdSlot] = useState('Morning OPD (9 AM – 1:30 PM)');

  if (!item) return null;

  const activeDepartment = selectedDept || item?.details?.departments?.[0] || 'General Consultation';

  const principal = loanLakhs * 100000;
  const monthlyRate = rate / 12 / 100;
  const months = years * 12;
  const emi = Math.round(
    (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1),
  );

  const openWhatsAppEnquiry = () => {
    const text = `Hello Amaravatiwebdesigner, I viewed "${item.name}" (${item.area}) on your portal and want more details / a similar website.`;
    window.open(
      `https://wa.me/91${STUDIO_CONFIG.phone}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const handleOpdBooking = (e) => {
    e.preventDefault();
    const text = [
      `Hello ${item.name}, I would like to book an OPD appointment.`,
      `• Patient: ${patientName || 'Guest'}`,
      `• Department: ${activeDepartment}`,
      `• Preferred Slot: ${opdSlot}`,
      `(Sent via Amaravatiwebdesigner Demo)`,
    ].join('\n');
    window.open(
      `https://wa.me/91${STUDIO_CONFIG.phone}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={item.name} onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close details">
          ✕
        </button>

        <div className="modal-hero">
          <img src={item.image} alt={item.name} loading="lazy" />
          <div className="modal-hero-overlay">
            <span className="modal-badge">{item.badge}</span>
            <h3>{item.name}</h3>
            <p>⌖ {item.area} · ◷ {item.timings}</p>
          </div>
        </div>

        <div className="modal-body">
          <p className="modal-summary">{item.summary}</p>

          {item.category === 'hospitals' && (
            <>
              <div className="opd-strip">
                {item.details.opdSchedule?.map((slot) => (
                  <div className="opd-slot-card" key={slot.session}>
                    <small>{slot.days}</small>
                    <strong>{slot.session}</strong>
                    <span>{slot.time}</span>
                  </div>
                ))}
              </div>

              <div className="detail-grid">
                <div className="detail-box">
                  <small>LEAD CONSULTANT</small>
                  <strong>{item.details.leadDoctor}</strong>
                  <p className="detail-sub">{item.details.consultationFee}</p>
                </div>
                <div className="detail-box">
                  <small>SELECT DEPARTMENT</small>
                  <div className="dept-pills">
                    {item.details.departments.map((d) => (
                      <button
                        key={d}
                        type="button"
                        className={activeDepartment === d ? 'dept-pill active' : 'dept-pill'}
                        onClick={() => setSelectedDept(d)}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="detail-box">
                  <small>CLINIC FACILITIES</small>
                  <ul>
                    {item.details.facilities.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                </div>
              </div>

              <form className="opd-booking-box" onSubmit={handleOpdBooking}>
                <div className="opd-booking-head">
                  <strong>Instant OPD WhatsApp Booking</strong>
                  <span>Selected: {activeDepartment}</span>
                </div>
                <div className="opd-booking-fields">
                  <input
                    type="text"
                    required
                    placeholder="Patient full name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                  />
                  <select value={opdSlot} onChange={(e) => setOpdSlot(e.target.value)}>
                    <option>Morning OPD (9 AM – 1:30 PM)</option>
                    <option>Evening OPD (5 PM – 8:30 PM)</option>
                    <option>Next Available Slot</option>
                  </select>
                  <button type="submit" className="btn-primary">
                    💬 Book OPD on WhatsApp →
                  </button>
                </div>
              </form>
            </>
          )}

          {item.category === 'realestate' && (
            <>
              <div className="detail-grid">
                <div className="detail-box">
                  <small>CONFIGURATION & PRICE</small>
                  <strong>{item.details.priceLabel}</strong>
                  <p className="detail-sub">{item.details.plotSizes} · {item.details.reraId}</p>
                </div>
                <div className="detail-box">
                  <small>PROJECT AMENITIES</small>
                  <ul>
                    {item.details.amenities.map((a) => <li key={a}>{a}</li>)}
                  </ul>
                </div>
                <div className="detail-box">
                  <small>LOCATION ADVANTAGE</small>
                  <p className="detail-sub">{item.details.locationAdvantage}</p>
                </div>
              </div>

              <div className="emi-box">
                <div className="emi-head">
                  <strong>Interactive EMI Estimator ({rate}% p.a.)</strong>
                  <span>Est. ₹{emi.toLocaleString('en-IN')} / month</span>
                </div>
                <div className="emi-sliders">
                  <label>
                    Loan Amount: <b>₹{loanLakhs} Lakhs</b>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={loanLakhs}
                      onChange={(e) => setLoanLakhs(Number(e.target.value))}
                    />
                  </label>
                  <label>
                    Tenure: <b>{years} Years</b>
                    <input
                      type="range"
                      min="5"
                      max="25"
                      value={years}
                      onChange={(e) => setYears(Number(e.target.value))}
                    />
                  </label>
                </div>
              </div>
            </>
          )}

          {item.category === 'malls' && (
            <div className="detail-grid">
              <div className="detail-box">
                <small>LAYOUT & PARKING</small>
                <strong>{item.details.floors}</strong>
                <p className="detail-sub">{item.details.currentOffer}</p>
              </div>
              <div className="detail-box">
                <small>KEY HIGHLIGHTS</small>
                <ul>
                  {item.details.topBrands.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
              <div className="detail-box">
                <small>VISITOR FACILITIES</small>
                <ul>
                  {item.details.facilities.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
            </div>
          )}

          {item.category === 'education' && (
            <div className="detail-grid">
              <div className="detail-box">
                <small>BATCH TIMINGS</small>
                <strong>{item.details.batchTimings}</strong>
              </div>
              <div className="detail-box">
                <small>PROGRAMS OFFERED</small>
                <ul>
                  {item.details.courses.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
              <div className="detail-box">
                <small>CAMPUS FACILITIES</small>
                <ul>
                  {item.details.facilities.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
            </div>
          )}

          <div className="modal-actions">
            <button type="button" className="btn-primary" onClick={openWhatsAppEnquiry}>
              💬 Enquire on WhatsApp
            </button>
            <a
              className="btn-secondary"
              href={`https://maps.google.com/?q=${encodeURIComponent(item.details.mapQuery)}`}
              target="_blank"
              rel="noreferrer"
            >
              ⌖ Open Google Map ↗
            </a>
            <button type="button" className="btn-ghost" onClick={() => onBuildSimilar(item)}>
              ✨ Claim / Build Similar Site
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
