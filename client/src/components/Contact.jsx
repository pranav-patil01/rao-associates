import { useState } from 'react';
import Icon from './Icon.jsx';
import useReveal from '../hooks/useReveal.js';

const SERVICE_OPTIONS = [
  'GST Registration', 'GST Return Filing', 'GST Audit', 'Income Tax Return', 'Income Tax Advisory',
  'Company Formation', 'EPF Registration', 'EPF Return', 'ESIC Registration', 'ESIC Return',
  'Udyog Aadhaar', 'Shop Act License', 'Book an Appointment', 'Something else',
];

export default function Contact() {
  const [headRef, headVisible] = useReveal();
  const [gridRef, gridVisible] = useReveal();

  const [form, setForm] = useState({
    name: '', phone: '', email: '', service: SERVICE_OPTIONS[0], message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Enquiry: ${form.service} — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nService: ${form.service}\n\nMessage:\n${form.message}`
    );
    // No backend is wired up — this opens a pre-filled email as a fallback.
    window.location.href = `mailto:raosahebpatil91@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div ref={headRef} className={`section-head reveal${headVisible ? ' is-visible' : ''}`}>
          <span className="eyebrow">Get in touch</span>
          <h2>Tell us what you need — we'll take it from there</h2>
          <p>Fill in the form and it'll open a pre-filled email to send us, or reach out directly by phone or WhatsApp.</p>
        </div>
        <div ref={gridRef} className={`contact__grid reveal${gridVisible ? ' is-visible' : ''}`}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="field-row">
              <div className="field">
                <label htmlFor="cf-name">Full name</label>
                <input id="cf-name" required placeholder="Your name" value={form.name} onChange={update('name')} />
              </div>
              <div className="field">
                <label htmlFor="cf-phone">Phone number</label>
                <input id="cf-phone" required placeholder="10-digit mobile number" value={form.phone} onChange={update('phone')} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="cf-email">Email address</label>
              <input id="cf-email" type="email" placeholder="you@example.com" value={form.email} onChange={update('email')} />
            </div>
            <div className="field">
              <label htmlFor="cf-service">Service needed</label>
              <select id="cf-service" value={form.service} onChange={update('service')}>
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="cf-message">Message</label>
              <textarea
                id="cf-message"
                rows="4"
                placeholder="Tell us a bit about what you need"
                value={form.message}
                onChange={update('message')}
              />
            </div>
            <button type="submit" className="btn btn--primary" style={{ width: '100%', justifyContent: 'center' }}>
              Send Message
            </button>
            <p className="form-note">
              Submitting opens your email app with these details pre-filled to raosahebpatil91@gmail.com —
              nothing is sent automatically from this page.
            </p>
            <div className={`form-success${submitted ? ' is-shown' : ''}`}>
              Your email app should now be open with your message ready to send. Prefer to talk instead? Call or WhatsApp us directly.
            </div>
          </form>
          <div className="contact-info">
            <div className="info-card">
              <Icon name="phone" />
              <div>
                <h5>Call us</h5>
                <a href="tel:+918625944611">+91 86259 44611</a><br />
                <a href="tel:+917821070851">+91 78210 70851</a>
              </div>
            </div>
            <div className="info-card">
              <Icon name="mail" />
              <div><h5>Email us</h5><a href="mailto:raosahebpatil91@gmail.com">raosahebpatil91@gmail.com</a></div>
            </div>
            <div className="info-card">
              <Icon name="clock" />
              <div>
                <h5>Business hours</h5>
                <p>Mon – Sat: 10:00 AM – 7:00 PM<br />Sunday: Closed <em style={{ opacity: 0.6 }}>(placeholder — confirm actual hours)</em></p>
              </div>
            </div>
            <div className="info-card">
              <Icon name="pin" />
              <div><h5>Location</h5><p>Maharashtra, India <em style={{ opacity: 0.6 }}>(add exact address)</em></p></div>
            </div>
            <div className="map-frame">
              <iframe
                title="Rao Associates location"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Rao%20Associates%20Tax%20Consultant%20Maharashtra%20India&output=embed"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
