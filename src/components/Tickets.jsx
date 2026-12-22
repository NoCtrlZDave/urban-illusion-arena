import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Clock3, Info, Check } from 'lucide-react';
import { BUSINESS, formatNaira } from '../data.js';
import { usePrefersReducedMotion } from '../hooks/useMedia.js';

gsap.registerPlugin(ScrollTrigger);

export default function Tickets() {
  const root = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [hover, setHover] = useState(false);

  useGSAP(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: root.current, start: 'top 76%', once: true },
      });
      tl.fromTo('.tickets-label', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, immediateRender: false })
        .fromTo('.tickets-title', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.0, immediateRender: false }, 0.05)
        .fromTo('.tickets-head-note', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, immediateRender: false }, 0.2)
        .fromTo('.ticket-card', { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 1.0, immediateRender: false }, 0.2)
        .fromTo('.ticket-side', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.7, immediateRender: false }, 0.35);

      gsap.to('.ticket-glow', { scale: 1.15, opacity: 0.5, duration: 3.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    }, root);
    return () => ctx.revert();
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
            <span className="label tickets-label">05 / Admission</span>
            <h2 className="display tickets-title">ONE TICKET.<br />ONE <em>UNFORGETTABLE</em> VISIT.</h2>
          </div>
          <p className="body-lg tickets-head-note">A single, simple price for the full guided experience. No hidden fees, no complicated packages.</p>
        </div>

        <div className="tickets-body">
          <article className="ticket-card" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
            <div className="ticket-top">
              <div>
                <p className="ticket-tag">Urban Illusion Arena • Owerri</p>
                <h3>Standard Arena Entry</h3>
              </div>
              <div className="ticket-spiral" aria-hidden="true">
                <svg viewBox="0 0 100 100">
                  <path d="M50 50 C50 42 58 42 58 50 C58 62 38 62 38 48 C38 30 66 30 66 50 C66 74 26 74 26 46 C26 16 82 16 82 52" fill="none" stroke="var(--turquoise)" strokeWidth="1.5" />
                </svg>
              </div>
            </div>

            <div className="ticket-price">
              <span className="currency">₦</span>
              <span className="amount">{(BUSINESS.price / 1000).toFixed(0)},000</span>
              <span className="per">per person</span>
            </div>

            <div className="ticket-perf" aria-hidden="true">
              {Array.from({ length: 14 }).map((_, i) => <span key={i} />)}
            </div>

            <div className="ticket-bottom">
              <ul className="ticket-list">
                <li><Check size={16} aria-hidden="true" /> Full access to the Urban Illusion Arena experience</li>
                <li><Clock3 size={16} aria-hidden="true" /> Guided tour lasts approximately 1 hour</li>
                <li><Check size={16} aria-hidden="true" /> Children under 2 years enter free</li>
              </ul>
              <button className="btn-primary ticket-cta" onClick={goBooking}>
                Plan your visit <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            </div>
          </article>

          <div className="ticket-aside">
            <div className="ticket-side">
              <Info size={22} aria-hidden="true" />
              <h3>Walk-ins welcome</h3>
              <p>You can visit without an appointment. We recommend an advance WhatsApp enquiry for a smoother arrival, especially for groups.</p>
            </div>
            <div className="ticket-side">
              <Clock3 size={22} aria-hidden="true" />
              <h3>Payment at venue</h3>
              <p>Payment is made on-site. No online checkout is collected through this website.</p>
            </div>
            <div className={`ticket-hover-note ${hover ? 'is-active' : ''}`}>
              <span>{formatNaira(BUSINESS.price)}</span>
              <span>flat rate / all ages 2+</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

