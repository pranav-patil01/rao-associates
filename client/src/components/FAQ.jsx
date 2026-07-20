import { useState } from 'react';
import Icon from './Icon.jsx';
import faqs from '../data/faqs.js';
import useReveal from '../hooks/useReveal.js';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const [headRef, headVisible] = useReveal();
  const [listRef, listVisible] = useReveal();

  return (
    <section className="faq" id="faq">
      <div className="wrap">
        <div ref={headRef} className={`section-head reveal${headVisible ? ' is-visible' : ''}`}>
          <span className="eyebrow">Common questions</span>
          <h2>Frequently asked questions</h2>
        </div>
        <div ref={listRef} className={`faq__list reveal${listVisible ? ' is-visible' : ''}`}>
          {faqs.map((item, i) => (
            <div className={`faq-item${openIndex === i ? ' is-open' : ''}`} key={item.q}>
              <button
                type="button"
                className="faq-item__q"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                {item.q}
                <Icon name="cross" />
              </button>
              <div className="faq-item__a">
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
