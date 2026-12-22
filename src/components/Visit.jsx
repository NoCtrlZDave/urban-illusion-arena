import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { MapPin, Clock4, MessageCircle, Navigation, Camera, Phone } from 'lucide-react';
import { BUSINESS } from '../data.js';
import { usePrefersReducedMotion } from '../hooks/useMedia.js';
import BookingForm from './BookingForm.jsx';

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
    const match = todayHours.time.match(/(\d+):(\d+)\s*(AM|PM)\s*–\s*(\d+):(\d+)\s*(AM|PM)/);
    if (match) {
      let [, sh, sm, sap, eh, em, eap] = match;
      let s = (Number(sh) % 12) * 60 + Number(sm); if (sap === 'PM') s += 720;
      let e = (Number(eh) % 12) * 60 + Number(em); if (eap === 'PM') e += 720;
      open = mins >= s && mins < e;
    }
  }
  return { open, label: `${parts.weekday} ${parts.hour}:${parts.minute} (Lagos)`, today };
}

export default function Visit() {
  const root = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [mapVisible, setMapVisible] = useState(false);
  const mapRef = useRef(null);
  const { open, label } = useLagosTime();

  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setMapVisible(true); io.disconnect(); }
    }, { rootMargin: '200px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(() => {
    if (reduced) return;
    gsap.fromTo('.visit-title', { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: root.current, start: 'top 80%' },
    });
    gsap.fromTo('.visit-info-block', { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '.visit-info', start: 'top 85%' },
    });
    gsap.fromTo('.visit-map', { opacity: 0, scale: 0.96 }, {
      opacity: 1, scale: 1, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.visit-map', start: 'top 88%' },
    });
  }, { scope: root, dependencies: [reduced] });

  return (
    <section id="visit" className="visit section-pad" ref={root}>
      <div className="container-shell">
        <div className="visit-head">
          <div>
            <span className="label">06 / Visit information</span>
            <h2 className="visit-title display">FIND YOUR WAY<br /><em>INTO THE ILLUSION.</em></h2>
          </div>
          <div className={`open-status ${open ? 'is-open' : ''}`}>
            <span className="status-dot" />
            <span>{open ? 'Open now' : 'Currently closed'}</span>
            <small>{label}</small>
          </div>
        </div>

        <div className="visit-layout">
          <div className="visit-info">
            <article className="visit-info-block">
              <div className="info-icon"><MapPin size={21} strokeWidth={1.5} aria-hidden="true" /></div>
              <div>
                <h3>Address</h3>
                <p>{BUSINESS.addressLine}</p>
                <a href={BUSINESS.mapLink} target="_blank" rel="noopener noreferrer" className="text-link">Get directions <Navigation size={14} aria-hidden="true" /></a>
              </div>
            </article>

            <article className="visit-info-block">
              <div className="info-icon"><Clock4 size={21} strokeWidth={1.5} aria-hidden="true" /></div>
              <div className="visit-hours">
                <h3>Opening hours</h3>
                <ul>
                  {BUSINESS.hours.map((h) => (
                    <li key={h.day} className={h.closed ? 'is-closed' : ''}>
                      <span>{h.day}</span><span>{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article className="visit-info-block">
              <div className="info-icon"><MessageCircle size={21} strokeWidth={1.5} aria-hidden="true" /></div>
              <div>
                <h3>Visits &amp; bookings</h3>
                <p>Walk-in visitors are welcome. Advance bookings are arranged through WhatsApp. Payment is made at the venue.</p>
                <a
                  className="btn-primary visit-whatsapp"
                  href={`https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent('Hello Urban Illusion Arena, I would like to enquire about visiting the arena. Please share the booking details.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp
                </a>
              </div>
            </article>

            <article className="visit-info-block visit-contact">
              <div className="info-icon"><Phone size={21} strokeWidth={1.5} aria-hidden="true" /></div>
              <div>
                <h3>Contact</h3>
                <p><a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a></p>
                <p><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></p>
                <div className="contact-social">
                  <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer"><Camera size={16} aria-hidden="true" /> {BUSINESS.instagramHandle}</a>
                  <a href={BUSINESS.facebookUrl} target="_blank" rel="noopener noreferrer">Facebook <Navigation size={13} aria-hidden="true" /></a>
                </div>
              </div>
            </article>
          </div>

          <div className="visit-map-wrap">
            <div className="visit-map" ref={mapRef}>
              {mapVisible ? (
                <iframe
                  title="Map showing the search area for Urban Illusion Arena, Mbari Street, Ikenegbu, Owerri"
                  src={BUSINESS.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div className="map-placeholder"><MapPin size={28} aria-hidden="true" /><span>Loading map…</span></div>
              )}
              <div className="map-overlay">
                <span className="map-label">Owerri · Imo State · Nigeria</span>
                <a href={BUSINESS.mapLink} target="_blank" rel="noopener noreferrer">Open in Google Maps <ArrowLink /></a>
              </div>
            </div>
          </div>
        </div>

        <div id="booking" className="booking-section">
          <div className="booking-head">
            <div>
              <span className="label">Plan your visit</span>
              <h2 className="display">START THE<br /><em>CONVERSATION.</em></h2>
            </div>
            <p>Tell us when you would like to come and how many of you there will be. We will prepare a message for WhatsApp.</p>
          </div>
          <BookingForm />
        </div>
      </div>
    </section>
  );
}

function ArrowLink() {
  return <Navigation size={14} aria-hidden="true" />;
}

