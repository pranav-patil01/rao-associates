import { useState } from 'react';
import Icon from './Icon.jsx';

export default function ServiceCard({ service }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`service-card${open ? ' is-open' : ''}`} id={service.id}>
      <div className="service-icon">
        <Icon name={service.icon} />
        <Icon name={service.accent} className="service-icon__accent" />
      </div>
      <h4>{service.title}</h4>
      <p>{service.desc}</p>
      <button type="button" className="service-card__toggle" onClick={() => setOpen((o) => !o)}>
        View details <Icon name="cross" />
      </button>
      <div className="service-card__detail">
        <div className="service-card__detail-inner">
          <h5>Documents required</h5>
          <p>{service.docs.join(' · ')}</p>
          <h5>Typical process</h5>
          <ol>
            {service.process.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
