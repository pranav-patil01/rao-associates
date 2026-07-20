import Icon from './Icon.jsx';
import FounderPhoto from './FounderPhoto.jsx';
import useReveal from '../hooks/useReveal.js';

export default function About() {
  const [headRef, headVisible] = useReveal();
  const [gridRef, gridVisible] = useReveal();

  return (
    <section className="about" id="about">
      <div className="wrap">
        <div ref={headRef} className={`section-head reveal${headVisible ? ' is-visible' : ''}`}>
          <span className="eyebrow">About Rao Associates</span>
          <h2>Compliance handled by people who actually read the fine print</h2>
        </div>
        <div ref={gridRef} className={`about__grid reveal${gridVisible ? ' is-visible' : ''}`}>
          <div className="about__story">
            <p>
              Rao Associates was built on a simple idea: tax and compliance work shouldn't feel like a scramble
              every filing season. We work with individuals, shopkeepers, startups and growing businesses across
              Maharashtra — handling the paperwork so our clients can focus on running their business.
            </p>
            <p>
              Every engagement starts with understanding your specific situation, not a one-size-fits-all
              checklist. That's what keeps clients coming back year after year.
            </p>
            <div className="about__values">
              <div className="value-card"><span className="eyebrow">Mission</span><h4>Simplify compliance</h4><p>Make GST, tax and registration work straightforward for every client, regardless of size.</p></div>
              <div className="value-card"><span className="eyebrow">Vision</span><h4>Trusted by default</h4><p>Be the first call a business makes for anything tax or compliance related.</p></div>
              <div className="value-card"><span className="eyebrow">Values</span><h4>Transparency</h4><p>Clear timelines, clear pricing, no surprises at filing time.</p></div>
              <div className="value-card"><span className="eyebrow">Approach</span><h4>Personal attention</h4><p>Every client works directly with a consultant who knows their file.</p></div>
            </div>
          </div>
          <div>
            <div className="founder-card">
              <FounderPhoto />
              <h4>Raosaheb Patil</h4>
              <span className="role">FOUNDER &amp; PRINCIPAL CONSULTANT</span>
              <p className="bio">
                Raosaheb founded Rao Associates to give individuals and small businesses the same level of
                attentive, accurate compliance support that larger firms reserve for big clients.{' '}
                <em style={{ opacity: 0.6 }}>(Add a short note on background / credentials here.)</em>
              </p>
            </div>
            <div className="why-list">
              <div className="why-item"><Icon name="shield" /><div><h5>Data handled in confidence</h5><p>Your financial documents are never shared beyond what's needed to file.</p></div></div>
              <div className="why-item"><Icon name="clock" /><div><h5>Deadlines tracked for you</h5><p>We flag upcoming due dates before they become urgent.</p></div></div>
              <div className="why-item"><Icon name="percent" /><div><h5>Transparent pricing</h5><p>You'll know the cost before any work begins — no hidden add-ons.</p></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
