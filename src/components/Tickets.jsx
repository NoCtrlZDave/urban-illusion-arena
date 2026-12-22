import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Clock3, Info, Check } from 'lucide-react';
import { BUSINESS, formatNaira } from '../data.js';
import { usePrefersReducedMotion } from '../hooks/useMedia.js';

export default function Tickets() {
  const root = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [hover, setHover] = useState(false);

  useGSAP(() => {
    if (reduced) return;
    gsap.fromTo('.ticket-card', { opacity: 0, y: 60, rotateX: 8 }, {
      opacity: 1, y: 0, rotateX: 0, duration: 1.1, ease: 'power3.out',
      scrollTrigger: { trigger: root.current, start: 'top 78%' },
    });
    gsap.fromTo('.ticket-side', { opacity: 0, x: 50 }, {
      opacity: 1, x: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '.ticket-side', start: 'top 85%' },
    });
    gsap.to('.ticket-glow', { scale: 1.15, opacity: 0.5, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  }, { scope: root, dependencies: [reduced] });

  const goBooking = () => {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section id="tickets" className="tickets section-pad" ref={root}>
      <div className="tickets-glow ticket-glow" aria-hidden="true" />
      <div className="container-shell">
        <div className="tickets-head">
          <div>
            <span className="label">05 / Tickets</span>
            <h2 className="display">ONE PRICE.<br /><em>ONE EXPERIENCE.</em></h2>
          </div>
          <p className="body-lg tickets-head-note">No complicated tiers. Everyone who enters gets the same full experience.</p>
        </div>

        <div className="tickets-body">
          <div className="ticket-card" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
            <div className="ticket-top">
              <div>
                <span className="ticket-tag">ADMISSION</span>
                <h3>URBAN ILLUSION<br />ARENA</h3>
              </div>
              <div className="ticket-spiral" aria-hidden="true">
                <svg viewBox="0 0 100 100">
                  <path d="M50 50 C50 40 62 40 62 50 C62 64 36 64 36 49 C36 30 72 30 72 50 C72 74 28 74 28 48 C28 20 82 20 82 50" fill="none" stroke="#2fd6c6" strokeWidth="2.5" strokeLinecap="round" transform="rotate(-15 50 50)" />
                </svg>
              </div>
            </div>
            <div className="ticket-price">
              <span className="currency">₦</span>
              <span className="amount">15,000</span>
              <span className="per">/ person</span>
            </div>
            <div className="ticket-perf" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
            <div className="ticket-bottom">
              <ul className="ticket-list">
                <li><Check size={16} aria-hidden="true" /> Adults — {formatNaira(BUSINESS.price)} per person</li>
                <li><Check size={16} aria-hidden="true" /> Children aged 2+ — {formatNaira(BUSINESS.price)} per person</li>
                <li><Check size={16} aria-hidden="true" /> Children under 2 — Free</li>
                <li><Check size={16} aria-hidden="true" /> Tour duration — {BUSINESS.tourDuration}</li>
              </ul>
              <button className="btn-primary ticket-cta" onClick={goBooking}>
                Plan your visit <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="ticket-aside">
            <article className="ticket-side">
              <Clock3 size={22} strokeWidth={1.5} aria-hidden="true" />
              <h3>Timing &amp; late arrivals</h3>
              <p>Your visit takes approximately one hour. Late arrivals may need to join the next available group.</p>
            </article>
            <article className="ticket-side">
              <Info size={22} strokeWidth={1.5} aria-hidden="true" />
              <h3>Pay at the venue</h3>
              <p>Advance bookings are arranged by WhatsApp enquiry. Payment is made at the venue — no online payment.</p>
            </article>
            <div className={`ticket-hover-note ${hover ? 'is-active' : ''}`} aria-hidden="true">
              <span>Walk-ins welcome</span>
              <span>Advance enquiries available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
