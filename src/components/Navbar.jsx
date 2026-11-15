import React, { useState, useEffect, useRef } from 'react';
import { nav } from '../data/content';
import './Navbar.css';

export default function Navbar({ lenisRef }) {
  const [isOpen, setIsOpen] = useState(false);
  const overlayRef = useRef(null);
  const toggleBtnRef = useRef(null);

  // Body scroll lock via Lenis and overflow
  useEffect(() => {
    const lenis = lenisRef?.current;
    if (isOpen) {
      if (lenis) lenis.stop();
      document.body.style.overflow = 'hidden';
    } else {
      if (lenis) lenis.start();
      document.body.style.overflow = '';
    }

    return () => {
      if (lenis) lenis.start();
      document.body.style.overflow = '';
    };
  }, [isOpen, lenisRef]);

  // Handle ESC key to close overlay
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Focus trap within open overlay
  useEffect(() => {
    if (!isOpen || !overlayRef.current) return;

    const focusableElements = overlayRef.current.querySelectorAll(
      'a[href], button:not([disabled])'
    );
    if (!focusableElements.length) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    firstElement.focus();

    const handleTrap = (e) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    const overlay = overlayRef.current;
    overlay.addEventListener('keydown', handleTrap);
    return () => overlay.removeEventListener('keydown', handleTrap);
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header className="nav-header">
      <nav className="nav-container" aria-label="Main Navigation">
        {/* 1. Left: Brand Wordmark */}
        <div className="nav-col-left">
          <a href={nav.brandHref} className="nav-wordmark" onClick={handleLinkClick}>
            {nav.brand}
          </a>
        </div>

        {/* 2. Center: Desktop Nav Links */}
        <ul className="nav-links-desktop">
          {nav.links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        {/* 3. Right: Desktop CTA & Mobile Toggle */}
        <div className="nav-col-right">
          <a href={nav.contact.href} className="btn btn-white nav-contact-btn">
            {nav.contact.label}
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            className="nav-mobile-toggle"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-overlay"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className={`toggle-icon ${isOpen ? 'open' : ''}`} />
          </button>
        </div>

        {/* Full-Screen Black Mobile Overlay (< 1024px) */}
        {isOpen && (
          <div
            id="mobile-nav-overlay"
            ref={overlayRef}
            className="mobile-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="mobile-overlay-header">
              <a href={nav.brandHref} className="nav-wordmark" onClick={handleLinkClick}>
                {nav.brand}
              </a>
              <button
                type="button"
                className="mobile-close-btn"
                aria-label="Close navigation menu"
                onClick={() => setIsOpen(false)}
              >
                ✕
              </button>
            </div>

            <ul className="mobile-links-list">
              {nav.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={handleLinkClick}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mobile-overlay-footer">
              <a
                href={nav.contact.href}
                className="btn btn-white mobile-contact-btn"
                onClick={handleLinkClick}
              >
                {nav.contact.label}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
