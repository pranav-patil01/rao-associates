export default function Footer() {
  const year = new Date().getFullYear();

  const handlePlaceholder = (e) => {
    e.preventDefault();
    alert('Full policy page not yet written — happy to draft this once you confirm what it should cover.');
  };

  return (
    <footer>
      <div className="wrap">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href="#home" className="rao-logo">
              <svg className="rao-logo__seal" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="46" fill="none" stroke="#c6a15b" strokeWidth="2" />
                <text x="50" y="57" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="26" fill="#fff" fontWeight="600">RA</text>
              </svg>
              <span className="rao-logo__text"><b style={{ color: '#fff' }}>Rao Associates</b><span>Tax Consultants</span></span>
            </a>
            <p>Trusted tax and compliance support for individuals and businesses across Maharashtra.</p>
          </div>
          <div className="footer__col">
            <h5>Services</h5>
            <ul>
              <li><a href="#svc-gst-registration">GST Registration</a></li>
              <li><a href="#svc-income-tax-return">Income Tax Return</a></li>
              <li><a href="#svc-company-formation">Company Formation</a></li>
              <li><a href="#svc-epf-registration">EPF Registration</a></li>
            </ul>
          </div>
          <div className="footer__col">
            <h5>Company</h5>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer__col">
            <h5>Legal</h5>
            <ul>
              <li><a href="#" onClick={handlePlaceholder}>Privacy Policy</a></li>
              <li><a href="#" onClick={handlePlaceholder}>Terms &amp; Conditions</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>&copy; {year} Rao Associates. All rights reserved.</span>
          <span>Full legal pages available on request.</span>
        </div>
      </div>
    </footer>
  );
}
