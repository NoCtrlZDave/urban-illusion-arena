import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MapPin, Clock4, MessageCircle, Navigation, Camera, Phone } from 'lucide-react';
import { BUSINESS } from '../data.js';
import { usePrefersReducedMotion } from '../hooks/useMedia.js';
import BookingForm from './BookingForm.jsx';

gsap.registerPlugin(ScrollTrigger);

function useLagosTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Lagos', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(now).reduce((acc, p) => ({ ...acc, [p.type]: p.value }), {});
  const dayMap = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday' };
  const today = dayMap[parts.weekday] || parts.weekday;
  const todayHours = BUSINESS.hours.find((h) => h.day === today);
  const mins = Number(parts.hour) * 60 + Number(parts.minute);
  let open = false;
  if (todayHours && !todayHours.closed) {
    const match = todayHours.time.match(/(\d+):(\d+)\s*(AM|PM)\s*[–-]\s*(\d+):(\d+)\s*(AM|PM)/i);
    if (match) {
      const to24 = (h, m, ap) => { let hh = Number(h) % 12; if (ap.toUpperCase() === 'PM') hh += 12; return hh * 60 + Number(m); };
      open = mins >= to24(match[1], match[2], match[3]) && mins < to24(match[4], match[5], match[6]);
    }
  }
  return { open, today, text: todayHours ? (todayHours.closed ? 'Closed today' : todayHours.time) : '' };
}

export default function Visit() {
  const root = useRef(null);
  const status = useLagosTime();
  const reduced = usePrefersReducedMotion();

  useGSAP(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: root.current, start: 'top 74%', once: true },
      });
      tl.fromTo('.visit-label', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, immediateRender: false })
        .fromTo('.visit-title', { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 0.9, immediateRender: false }, 0.05)
        .fromTo('.visit-info-block', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.7, immediateRender: false }, 0.2)
        .fromTo('.visit-map-wrap', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, immediateRender: false }, 0.2)
        .fromTo('.booking-section', { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.9, immediateRender: false }, 0.45);
    }, root);
    return () => ctx.revert();
  }, { scope: root, dependencies: [reduced] });

  return (
    <section id="visit" className="visit section-pad" ref={root}>
      <div className="container-shell">
        <div className="visit-head">
          <div>
            <span className="label visit-label">06 / Visit &amp; contact</span>
            <h2 className="display visit-title">FIND US IN <em>OWERRI.</em></h2>
          </div>
          <div className={`open-status ${status.open ? 'is-open' : ''}`} aria-live="polite">
            <span className="status-dot" aria-hidden="true" />
            <span>{status.open ? 'Open now' : 'Currently closed'}</span>
            <small>{status.today} · {status.text}</small>
          </div>
        </div>

        <div className="visit-layout">
          <div className="visit-info">
            <div className="visit-info-block">
              <div className="info-icon"><MapPin size={22} strokeWidth={1.5} aria-hidden="true" /></div>
              <div>
                <h3>Location</h3>
                <p>{BUSINESS.address}</p>
                <a className="text-link" href={BUSINESS.mapLink} target="_blank" rel="noopener noreferrer">
                  Open in Google Maps <Navigation size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="visit-info-block">
              <div className="info-icon"><Clock4 size={22} strokeWidth={1.5} aria-hidden="true" /></div>
              <div className="visit-hours">
                <h3>Opening hours</h3>
                <ul>
                  {BUSINESS.hours.map((h) => (
                    <li key={h.day} className={h.closed ? 'is-closed' : ''}>
                      <span>{h.day}</span>
                      <span>{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="visit-info-block">
              <div className="info-icon"><MessageCircle size={22} strokeWidth={1.5} aria-hidden="true" /></div>
              <div>
                <h3>Book / contact</h3>
                <p>Walk-ins are welcome. For the smoothest experience, send us a WhatsApp message before you come.</p>
                <p><a href={BUSINESS.telLink}><Phone size={14} aria-hidden="true" style={{display:'inline', verticalAlign:'-2px'}} /> {BUSINESS.phoneDisplay}</a></p>
                <a className="btn-primary visit-whatsapp" href={BUSINESS.whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={17} aria-hidden="true" /> Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="visit-info-block">
              <div className="info-icon"><Camera size={22} strokeWidth={1.5} aria-hidden="true" /></div>
              <div>
                <h3>Follow the story</h3>
                <p>See moments, updates and announcements on social.</p>
                <div className="contact-social">
                  <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
                    @urbanillusionarena
                  </a>
                  <a href={BUSINESS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 7.5a4.5 4.5 0 01-3.3-1.43V15a6 6 0 11-5.2-5.95v2.67a3.33 3.33 0 103.2 3.33V2h2.3a4.5 4.5 0 003 4.04V7.5z"/></svg>
                    TikTok
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="visit-map-wrap">
            <div className="visit-map">
              <iframe
                title="Urban Illusion Arena location on Google Maps"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(BUSINESS.address)}&output=embed`}
              />
            </div>
            <div className="map-overlay">
              <span className="map-label">{BUSINESS.shortAddress}</span>
              <a href={BUSINESS.mapLink} target="_blank" rel="noopener noreferrer">Directions <Navigation size={13} aria-hidden="true" /></a>
            </div>
          </div>
        </div>

        <div id="booking" className="booking-section">
          <div className="booking-head">
            <div>
              <span className="label">Plan a visit</span>
              <h2 className="display">BOOK YOUR <em>EXPERIENCE.</em></h2>
            </div>
            <p className="body-lg">Send a quick enquiry on WhatsApp. We'll confirm availability and help you plan your visit.</p>
          </div>
          <BookingForm />
        </div>
      </div>
    </section>
  );
}

