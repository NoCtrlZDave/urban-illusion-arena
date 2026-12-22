import { Camera, Navigation, MessageCircle, Mail } from 'lucide-react';
import { BUSINESS } from '../data.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container-shell">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo" aria-hidden="true">
              <svg viewBox="0 0 60 60"><path d="M30 30 C30 25 38 25 38 30 C38 39 21 39 21 29 C21 16 47 16 47 30 C47 48 13 48 13 28 C13 6 56 6 56 30" fill="none" stroke="#2fd6c6" strokeWidth="2.6" strokeLinecap="round" transform="rotate(-16 30 30)" /></svg>
            </div>
            <div>
              <strong className="display">URBAN ILLUSION<br />ARENA</strong>
              <span>{BUSINESS.tagline}</span>
            </div>
          </div>
          <div className="footer-links">
            <div>
              <h3>Explore</h3>
              <a href="#experience">Experience</a>
              <a href="#about">About</a>
              <a href="#gallery">Gallery</a>
              <a href="#tickets">Tickets</a>
              <a href="#visit">Visit Us</a>
            </div>
            <div>
              <h3>Connect</h3>
              <a href={`https://wa.me/${BUSINESS.whatsappNumber}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={13} aria-hidden="true" /> WhatsApp — {BUSINESS.phoneDisplay}</a>
              <a href={`mailto:${BUSINESS.email}`}><Mail size={13} aria-hidden="true" /> {BUSINESS.email}</a>
              <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer"><Camera size={13} aria-hidden="true" /> {BUSINESS.instagramHandle}</a>
            </div>
            <div>
              <h3>Find us</h3>
              <p>{BUSINESS.addressLine}</p>
              <a href={BUSINESS.mapLink} target="_blank" rel="noopener noreferrer">Directions <Navigation size={13} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Urban Illusion Arena — independent concept demonstration. Not an official commissioned website.</span>
          <span>Concept by a digital experience studio · Owerri, Nigeria</span>
        </div>
      </div>
    </footer>
  );
}

