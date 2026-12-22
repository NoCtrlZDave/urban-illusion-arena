import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Navigation, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data.js';
import { usePrefersReducedMotion } from '../hooks/useMedia.js';
import AmbientVideo from './AmbientVideo.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function Finale() {
  const root = useRef(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: root.current, start: 'top 72%', once: true },
      });
      tl.fromTo('.finale-label', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, immediateRender: false })
        .fromTo('.finale-line > span', { yPercent: 115 }, { yPercent: 0, stagger: 0.12, duration: 1.1, immediateRender: false }, 0.05)
        .fromTo('.finale-desc', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, immediateRender: false }, 0.25)
        .fromTo('.finale-actions', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, immediateRender: false }, 0.4)
        .fromTo('.finale-tagline', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, immediateRender: false }, 0.55);

      gsap.to('.finale-media-parallax', {
        yPercent: -10, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, { scope: root, dependencies: [reduced] });

  const goBooking = () => {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section id="finale" className="finale" ref={root}>
      <div className="finale-bg" aria-hidden="true">
        <div className="finale-media-parallax">
          <AmbientVideo
            src="/assets/videos/ambient-light-show.mp4"
            poster="/assets/videos/ambient-light-show-poster.jpg"
            className="finale-video"
            ariaLabel="Illustrative immersive light atmosphere footage"
          />
        </div>
        <div className="finale-video-overlay" />
        <div className="finale-video-vignette" />
      </div>
      <div className="finale-content container-shell">
        <span className="label finale-label">07 / The invitation</span>
        <h2 className="finale-title display">
          <span className="finale-line"><span>READY TO QUESTION</span></span>
          <span className="finale-line"><span>WHAT YOU <em>SEE?</em></span></span>
        </h2>
        <p className="finale-desc body-lg">Your next unforgettable experience starts at Urban Illusion Arena.</p>
        <div className="finale-actions">
          <button className="btn-primary" onClick={goBooking}>
            <MessageCircle size={17} aria-hidden="true" /> Plan your visit <ArrowUpRight size={16} aria-hidden="true" />
          </button>
          <a className="btn-ghost" href={BUSINESS.mapLink} target="_blank" rel="noopener noreferrer">
            Get directions <Navigation size={15} aria-hidden="true" />
          </a>
        </div>
        <p className="finale-tagline">{BUSINESS.tagline}</p>
        <p className="finale-footnote">Background visuals are illustrative stock atmosphere footage.</p>
      </div>
    </section>
  );
}


