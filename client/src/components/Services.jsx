import services from '../data/services.js';
import ServiceCard from './ServiceCard.jsx';
import useReveal from '../hooks/useReveal.js';

export default function Services() {
  const [headRef, headVisible] = useReveal();

  return (
    <section className="services" id="services">
      <div className="wrap">
        <div ref={headRef} className={`section-head reveal${headVisible ? ' is-visible' : ''}`}>
          <span className="eyebrow">What we handle</span>
          <h2>Every filing, registration and return — under one roof</h2>
          <p>From your first GST registration to ongoing compliance, each service below covers what it does, what you'll need, and how the process runs.</p>
        </div>
        <div className="services__grid">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
