import { useState, useEffect } from 'react';
import './Navbar.css';

const WA_LINK = 'https://wa.me/919999999999?text=Hi%2C%20I%27d%20like%20to%20discuss%20my%20requirement';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`} role="banner">
      <div className="navbar__inner container">
        {/* Wordmark Logo */}
        <a href="#hero" className="navbar__logo" aria-label="Growth X Factor – Home">
          <span className="logo__growth">Growth</span>
          <span className="logo__x"> X </span>
          <span className="logo__factor">Factor</span>
        </a>

        <nav className={`navbar__nav${menuOpen ? ' navbar__nav--open' : ''}`} aria-label="Main navigation">
          <ul className="navbar__links" role="list">
            {[
              { label: 'Services', href: '#services' },
              { label: 'Why Us', href: '#why-us' },
              { label: 'How We Work', href: '#how-we-work' },
              { label: 'About', href: '#about' },
              { label: 'Contact', href: '#contact' },
            ].map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="navbar__link" onClick={closeMenu}>{label}</a>
              </li>
            ))}
          </ul>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn--wa btn--sm" onClick={closeMenu}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.374 0 0 5.373 0 12c0 2.117.549 4.107 1.504 5.845L.057 23.882a.5.5 0 00.611.611l6.057-1.447A11.945 11.945 0 0012 24c6.626 0 12-5.373 12-12S18.626 0 12 0zm0 21.818a9.797 9.797 0 01-5.001-1.368l-.358-.213-3.712.886.9-3.608-.234-.371A9.773 9.773 0 012.182 12C2.182 6.577 6.577 2.182 12 2.182S21.818 6.577 21.818 12 17.423 21.818 12 21.818z"/>
            </svg>
            WhatsApp
          </a>
        </nav>

        <button
          className={`navbar__burger${menuOpen ? ' navbar__burger--open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
