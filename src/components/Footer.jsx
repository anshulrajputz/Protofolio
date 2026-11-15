import React from 'react';
import { footer } from '../data/content';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <a href="#top" className="footer-wordmark">
              {footer.brand}
            </a>
            <p className="footer-desc muted">{footer.description}</p>
          </div>

          {/* Pages Nav */}
          <nav className="footer-col" aria-label="Footer Pages Navigation">
            <h4 className="footer-heading">{footer.pagesHeading}</h4>
            <ul className="footer-links">
              {footer.pages.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* What We Do Nav */}
          <nav className="footer-col" aria-label="Footer Capabilities Navigation">
            <h4 className="footer-heading">{footer.whatWeDoHeading}</h4>
            <ul className="footer-links">
              {footer.whatWeDo.map((item, idx) => (
                <li key={idx}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Footer Bottom Bar with the single hairline */}
        <div className="footer-bottom-bar">
          <span className="footer-copyright">{footer.copyright}</span>
          <a href={footer.backToTop.href} className="footer-back-to-top">
            {footer.backToTop.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
