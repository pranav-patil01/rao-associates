import useCounter from '../hooks/useCounter.js';

function Stat({ target, suffix, label }) {
  const [ref, count] = useCounter(target);
  return (
    <div className="stat">
      <div className="num" ref={ref}>
        <span>{count.toLocaleString('en-IN')}</span>
        <small>{suffix}</small>
      </div>
      <div className="lbl">{label}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="stats">
      <div className="wrap stats__grid">
        <Stat target={10} suffix="+" label="Years Experience" />
        <Stat target={500} suffix="+" label="Happy Clients" />
        <Stat target={2000} suffix="+" label="GST Returns Filed" />
        <Stat target={150} suffix="+" label="Companies Registered" />
      </div>
    </section>
  );
}
