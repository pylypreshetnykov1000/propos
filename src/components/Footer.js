import React from 'react';
import { Zap } from 'lucide-react';
import './Footer.css';

const linkGroups = [
  { title: 'Platform', links: [
    { label: 'Features', href: '#features' },
    { label: 'Multi-Channel', href: '#multichannel' },
    { label: 'How It Works', href: '#how-it-works' },
  ]},
  { title: 'Company', links: [
    { label: 'About', href: '#contact' },
    { label: 'Contact', href: '#contact' },
    { label: 'Careers', href: '#contact' },
  ]},
  { title: 'Support', links: [
    { label: 'Help Center', href: '#contact' },
    { label: 'API Docs', href: '#contact' },
    { label: 'Status', href: '#contact' },
  ]},
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <div className="footer__logo-icon"><Zap size={16} /></div>
              <div>
                <span className="footer__logo-name">MyPosPro</span>
                <span className="footer__logo-sub">Ticket Broker Technology</span>
              </div>
            </div>
            <p className="footer__desc">
              100% free to use. We only charge a small fee per sale.
            </p>
          </div>

          {linkGroups.map((g) => (
            <div className="footer__col" key={g.title}>
              <h4 className="footer__col-title">{g.title}</h4>
              {g.links.map((l) => (
                <a key={l.label} href={l.href} className="footer__link">{l.label}</a>
              ))}
            </div>
          ))}
        </div>

        <div className="footer__tagline">
          <h2 className="footer__tagline-text">
            Turn your passion<br />
            <span className="footer__tagline-accent">into profit</span>
          </h2>
        </div>

        <div className="footer__bottom">
          <span className="footer__copy">
            &copy; {new Date().getFullYear()} MyPosPro. All rights reserved.
          </span>
          <div className="footer__legal">
            <a href="#contact" className="footer__legal-link">Privacy Policy</a>
            <a href="#contact" className="footer__legal-link">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
