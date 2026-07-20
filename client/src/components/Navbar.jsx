import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';

export default function Navbar({ onBurgerClick }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`rao-nav${scrolled ? ' is-scrolled' : ''}`} id="nav">
      <div className="wrap rao-nav__inner">
        <a href="#home" className="rao-logo">
          <svg className="rao-logo__seal" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" fill="none" stroke="#c6a15b" strokeWidth="2" />
            <circle cx="50" cy="50" r="37" fill="none" stroke="#c6a15b" strokeWidth="1" strokeDasharray="2 4" />
            <text x="50" y="57" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="26" fill="#fff" fontWeight="600">RA</text>
          </svg>
          <span className="rao-logo__text"><b>Rao Associates</b><span>Tax Consultants</span></span>
        </a>
        <nav className="rao-nav__links">
          <a href="#home">Home</a>
          <div className="rao-dropdown">
            <button type="button">Services <Icon name="chevron" /></button>
            <div className="rao-dropdown__menu">
              <div className="rao-dropdown__cat">GST</div>
              <a href="#svc-gst-registration">GST Registration</a>
              <a href="#svc-gst-return-filing">GST Return Filing</a>
              <div className="rao-dropdown__cat">Income Tax</div>
              <a href="#svc-income-tax-return">Income Tax Return</a>
              <a href="#svc-income-tax-advisory">Income Tax Advisory</a>
              <div className="rao-dropdown__cat">Registration</div>
              <a href="#svc-company-formation">Company Formation</a>
              <a href="#svc-udyog-aadhaar">Udyog Aadhaar</a>
              <div className="rao-dropdown__cat">EPF &amp; ESIC</div>
              <a href="#svc-epf-registration">EPF Registration</a>
              <a href="#svc-esic-registration">ESIC Registration</a>
            </div>
          </div>
          <a href="#about">About</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="rao-nav__cta">
          <a href="tel:+918625944611" className="btn btn--ghost btn--sm"><Icon name="phone" />Call</a>
          <a href="#contact" className="btn btn--gold btn--sm">Book Consultation</a>
        </div>
        <button className="rao-nav__burger" onClick={onBurgerClick} aria-label="Open menu">
          <Icon name="burger" />
        </button>
      </div>
    </header>
  );
}
