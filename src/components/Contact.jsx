import { useState } from 'react';
import './Contact.css';

const WA_LINK = 'https://wa.me/919999999999?text=Hi%2C%20I%27d%20like%20to%20discuss%20my%20requirement';

const SERVICE_OPTIONS = [
  'Lead Generation',
  'Customer Acquisition',
  'Managed Calling Operations',
  'Customer Engagement',
  'Market Research',
  'Idea Validation',
  'On-Ground Business Development',
  'Other / Not Sure',
];

const INITIAL = { name: '', phone: '', company: '', service: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required.';
    if (!form.phone.trim()) e.phone = 'Phone number is required.';
    else if (!/^\+?[\d\s\-]{7,15}$/.test(form.phone.trim())) e.phone = 'Enter a valid phone number.';
    if (!form.service) e.service = 'Please select what you need help with.';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setSubmitted(true);
  };

  return (
    <section className="contact section" id="contact">
      <div className="container contact__inner">
        {/* Left */}
        <div className="contact__info">
          <div className="kicker">Get in Touch</div>
          <h2 className="contact__heading">Have Something in Mind? Let's Talk.</h2>
          <p className="contact__sub">
            Tell us what your business needs. Our team will review your enquiry and get in touch with you.
          </p>

          <div className="contact__options">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="contact__option contact__option--wa">
              <span className="contact__option-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 2.117.549 4.107 1.504 5.845L.057 23.882a.5.5 0 00.611.611l6.057-1.447A11.945 11.945 0 0012 24c6.626 0 12-5.373 12-12S18.626 0 12 0zm0 21.818a9.797 9.797 0 01-5.001-1.368l-.358-.213-3.712.886.9-3.608-.234-.371A9.773 9.773 0 012.182 12C2.182 6.577 6.577 2.182 12 2.182S21.818 6.577 21.818 12 17.423 21.818 12 21.818z"/>
                </svg>
              </span>
              <div>
                <strong>Chat on WhatsApp</strong>
                <span>Get a quick response from our team</span>
              </div>
            </a>

            <a href="#contact-form" className="contact__option">
              <span className="contact__option-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </span>
              <div>
                <strong>Send an Enquiry</strong>
                <span>Fill the form and we'll get back to you</span>
              </div>
            </a>

            <a href={`${WA_LINK}+callback`} target="_blank" rel="noopener noreferrer" className="contact__option">
              <span className="contact__option-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
              </span>
              <div>
                <strong>Request a Callback</strong>
                <span>We'll call you at a suitable time</span>
              </div>
            </a>
          </div>
        </div>

        {/* Form */}
        <div className="contact__form-wrap" id="contact-form">
          {submitted ? (
            <div className="contact__success" role="alert">
              <span className="contact__success-icon" aria-hidden="true">✓</span>
              <h3>Thank you for reaching out!</h3>
              <p>Our team will contact you shortly.</p>
              <button className="btn btn--outline btn--sm" onClick={() => { setSubmitted(false); setForm(INITIAL); }}>
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit} noValidate aria-label="Enquiry form">
              <h3 className="contact__form-title">Short Enquiry Form</h3>

              <div className="field">
                <label htmlFor="name" className="field__label">Full Name <span aria-label="required">*</span></label>
                <input
                  id="name" name="name" type="text" autoComplete="name"
                  className={`field__input${errors.name ? ' field__input--err' : ''}`}
                  value={form.name} onChange={handleChange}
                  placeholder="Your full name"
                />
                {errors.name && <span className="field__err" role="alert">{errors.name}</span>}
              </div>

              <div className="field">
                <label htmlFor="phone" className="field__label">Phone Number <span aria-label="required">*</span></label>
                <input
                  id="phone" name="phone" type="tel" autoComplete="tel"
                  className={`field__input${errors.phone ? ' field__input--err' : ''}`}
                  value={form.phone} onChange={handleChange}
                  placeholder="+91 98765 43210"
                />
                {errors.phone && <span className="field__err" role="alert">{errors.phone}</span>}
              </div>

              <div className="field">
                <label htmlFor="company" className="field__label">Company / Business Name <span className="field__optional">(Optional)</span></label>
                <input
                  id="company" name="company" type="text" autoComplete="organization"
                  className="field__input"
                  value={form.company} onChange={handleChange}
                  placeholder="Your company or business name"
                />
              </div>

              <div className="field">
                <label htmlFor="service" className="field__label">What do you need help with? <span aria-label="required">*</span></label>
                <select
                  id="service" name="service"
                  className={`field__input field__select${errors.service ? ' field__input--err' : ''}`}
                  value={form.service} onChange={handleChange}
                >
                  <option value="">Select a service…</option>
                  {SERVICE_OPTIONS.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                {errors.service && <span className="field__err" role="alert">{errors.service}</span>}
              </div>

              <div className="field">
                <label htmlFor="message" className="field__label">Briefly describe your requirement <span className="field__optional">(Optional)</span></label>
                <textarea
                  id="message" name="message"
                  className="field__input field__textarea"
                  rows={4}
                  value={form.message} onChange={handleChange}
                  placeholder="Tell us more about what you need…"
                />
              </div>

              <button type="submit" className="btn btn--primary btn--md contact__submit">
                Submit Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
