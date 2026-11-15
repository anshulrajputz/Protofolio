import React from 'react';
import { contactCta } from '../data/content';
import './ContactCta.css';

export default function ContactCta() {
  return (
    <section className="section black" id="contact">
      <div className="section-inner contact-inner">
        <p className="kicker">{contactCta.kicker}</p>
        <h2 className="contact-heading">{contactCta.heading}</h2>
        <p className="muted contact-desc">{contactCta.description}</p>
        <div className="contact-btn-wrapper">
          <a href={contactCta.cta.href} className="btn btn-white contact-btn">
            {contactCta.cta.text}
          </a>
        </div>
      </div>
    </section>
  );
}
