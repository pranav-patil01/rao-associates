export default function MobileMenu({ open, onClose }) {
  return (
    <div className={`rao-mobile-menu${open ? ' is-open' : ''}`}>
      <a href="#home" onClick={onClose}>Home</a>
      <a href="#services" onClick={onClose}>Services</a>
      <a href="#about" onClick={onClose}>About</a>
      <a href="#testimonials" onClick={onClose}>Testimonials</a>
      <a href="#faq" onClick={onClose}>FAQ</a>
      <a href="#contact" onClick={onClose}>Contact</a>
      <div className="rao-mobile-menu__cta">
        <a href="tel:+918625944611" className="btn btn--ghost">Call Now</a>
        <a href="#contact" className="btn btn--gold" onClick={onClose}>Book Consultation</a>
      </div>
    </div>
  );
}
