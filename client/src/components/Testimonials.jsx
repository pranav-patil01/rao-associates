import { useRef } from 'react';
import Icon from './Icon.jsx';
import testimonials from '../data/testimonials.js';
import useReveal from '../hooks/useReveal.js';

export default function Testimonials() {
  const trackRef = useRef(null);
  const [headRef, headVisible] = useReveal();

  const scrollBy = (dx) => {
    trackRef.current?.scrollBy({ left: dx, behavior: 'smooth' });
  };

  return (
    <section className="testimonials" id="testimonials">
      <div className="wrap">
        <div ref={headRef} className={`section-head reveal${headVisible ? ' is-visible' : ''}`}>
          <span className="eyebrow">Client feedback</span>
          <h2>What clients say after working with us</h2>
          <p>A few sample notes from client conversations — swap these for your own reviews before publishing.</p>
        </div>
        <div className="t-track" ref={trackRef}>
          {testimonials.map((t) => (
            <div className="t-card" key={t.attrib}>
              <div className="stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Icon name="star" key={i} />
                ))}
              </div>
              <p className="quote">{t.quote}</p>
              <div className="attrib">{t.attrib}</div>
            </div>
          ))}
        </div>
        <div className="t-controls">
          <button type="button" aria-label="Previous" onClick={() => scrollBy(-360)}><Icon name="chevronLeft" /></button>
          <button type="button" aria-label="Next" onClick={() => scrollBy(360)}><Icon name="arrow" /></button>
        </div>
      </div>
    </section>
  );
}
