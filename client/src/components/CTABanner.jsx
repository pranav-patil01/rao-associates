import Icon from './Icon.jsx';
import useReveal from '../hooks/useReveal.js';

export default function CTABanner() {
  const [ref, visible] = useReveal();

  return (
    <section style={{ padding: '0 0 96px' }}>
      <div ref={ref} className={`cta-banner reveal${visible ? ' is-visible' : ''}`}>
        <h3>Ready to get your filings off your plate?</h3>
        <div className="row">
          <a href="tel:+918625944611" className="btn btn--gold"><Icon name="phone" />Call Now</a>
          <a href="https://wa.me/918625944611" target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
            <Icon name="whatsapp" />Message on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
