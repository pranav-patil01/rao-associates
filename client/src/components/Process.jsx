import useReveal from '../hooks/useReveal.js';

const steps = [
  { step: 1, title: 'Consultation', body: "We understand your situation — whether it's a first-time GST registration or a return that's overdue — and map out what's needed." },
  { step: 2, title: 'Document collection', body: 'A clear checklist of exactly what to send over, so nothing gets held up waiting on paperwork.' },
  { step: 3, title: 'Filing & compliance', body: 'Your registration, return or filing is prepared, reviewed and submitted — with confirmation shared once it\'s done.' },
  { step: 4, title: 'Ongoing support', body: 'We keep track of upcoming deadlines and stay available for any notices or questions that come up after filing.' },
];

export default function Process() {
  const [headRef, headVisible] = useReveal();
  const [lineRef, lineVisible] = useReveal();

  return (
    <section className="process" id="process">
      <div className="wrap">
        <div ref={headRef} className={`section-head reveal${headVisible ? ' is-visible' : ''}`}>
          <span className="eyebrow">How it works</span>
          <h2>A straightforward four-step process</h2>
        </div>
        <div ref={lineRef} className={`timeline reveal${lineVisible ? ' is-visible' : ''}`}>
          {steps.map((s) => (
            <div className="timeline-step" data-step={s.step} key={s.step}>
              <h4>{s.title}</h4>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
