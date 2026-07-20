import Icon from './Icon.jsx';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__shape hero__shape--1" />
      <div className="hero__shape hero__shape--2" />
      <div className="hero__shape hero__shape--3" />
      <div className="wrap hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">GST · Income Tax · Company Registration · EPF &amp; ESIC</span>
          <h1>Trusted Tax Consultants for Individuals &amp; Businesses</h1>
          <p className="lede">
            Helping businesses with GST, Income Tax, Company Registration, EPF, ESIC, and Compliance —
            handled end to end, so nothing slips past a deadline.
          </p>
          <div className="hero__cta-row">
            <a href="tel:+918625944611" className="btn btn--gold"><Icon name="phone" />Call Now</a>
            <a href="#contact" className="btn btn--primary">Get Free Consultation</a>
            <a
              href="https://wa.me/918625944611?text=Hi%20Rao%20Associates%2C%20I%27d%20like%20to%20know%20more%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
            >
              <Icon name="whatsapp" />WhatsApp
            </a>
          </div>
          <div className="hero__trust">
            <div className="hero__trust-avatars"><span /><span /><span /><span /></div>
            <p>Trusted by <b>500+ clients</b> across Maharashtra for filings that are always on time.</p>
          </div>
        </div>
        <div className="hero__visual">
          <div className="hero__card hero__card--top">
            <p>Founder</p>
            <h4>Raosaheb Patil</h4>
            <span>Principal Consultant</span>
          </div>
          <div className="hero__seal">
            <svg viewBox="0 0 200 200">
              <g className="ring-outer">
                <circle cx="100" cy="100" r="94" fill="none" stroke="#c6a15b" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" />
              </g>
              <circle cx="100" cy="100" r="80" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
              <g className="ring-inner">
                <circle cx="100" cy="100" r="66" fill="none" stroke="#5c8bf2" strokeWidth="1" strokeDasharray="3 5" />
              </g>
              <circle cx="100" cy="100" r="50" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" />
              <text x="100" y="94" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="34" fill="#fff" fontWeight="600">RA</text>
              <text x="100" y="116" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="2" fill="#e6cd94">EST. COMPLIANCE</text>
            </svg>
          </div>
          <div className="hero__card">
            <p>Filed Last Quarter</p>
            <h4>GSTR-3B &amp; ITR</h4>
            <span>Zero missed deadlines</span>
          </div>
        </div>
      </div>
    </section>
  );
}
