import React from 'react';
import './TrustBar.css';

const logos = [
  { name: 'StubHub', color: '#3b1d8e' },
  { name: 'SeatGeek', color: '#ff4445' },
  { name: 'Vivid Seats', color: '#7c3aed' },
  { name: 'TickPick', color: '#2563eb' },
  { name: 'Viagogo', color: '#16a34a' },
  { name: 'GoTickets', color: '#f59e0b' },
  { name: 'TicketNetwork', color: '#06b6d4' },
  { name: 'AXS', color: '#ec4899' },
  { name: 'Gametime', color: '#10b981' },
  { name: 'Ticket Master', color: '#1d4ed8' },
];

export default function TrustBar() {
  const doubled = [...logos, ...logos];

  return (
    <section className="marquee-section">
      <p className="marquee-section__label">
        Trusted by <strong>Top Industry Players</strong>
      </p>
      <div className="marquee">
        <div className="marquee__track">
          {doubled.map((logo, i) => (
            <div className="marquee__item" key={i}>
              <div className="marquee__logo-block" style={{ '--brand': logo.color }}>
                <span className="marquee__logo-icon" style={{ background: logo.color }}>
                  {logo.name.charAt(0)}
                </span>
                <span className="marquee__logo-name">{logo.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
