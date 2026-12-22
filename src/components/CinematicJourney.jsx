import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowUpRight, MapPin, Clock3, Users, Ticket } from 'lucide-react';
import { BUSINESS } from '../data.js';
import { useMediaQuery, usePrefersReducedMotion } from '../hooks/useMedia.js';
import AmbientVideo from './AmbientVideo.jsx';

gsap.registerPlugin(ScrollTrigger);

function DoorMark() {
  return (
    <svg viewBox="0 0 120 120" className="cj-door-mark" aria-hidden="true">
      <defs>
        <linearGradient id="doorSpiral" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9af7ee" />
          <stop offset="55%" stopColor="#2fd6c6" />
          <stop offset="100%" stopColor="#35a7ff" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(47,214,198,0.22)" strokeWidth="1" />
      <circle cx="60" cy="60" r="46" fill="none" stroke="rgba(47,214,198,0.1)" strokeWidth="1" />
      <path
        d="M60 60 C60 50 72 50 72 60 C72 74 44 74 44 58 C44 36 82 36 82 60 C82 90 28 90 28 56 C28 20 96 20 96 60"
        stroke="url(#doorSpiral)"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
        transform="rotate(-18 60 60)"
      />
      <circle cx="60" cy="60" r="5" fill="#f2eeea" />
    </svg>
  );
}

export default function CinematicJourney() {
  const root = useRef(null);
  const reduced = usePrefersReducedMotion();
  const isMobile = useMediaQuery('(max-width: 900px)');
  const isSmall = useMediaQuery('(max-width: 560px)');

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Initial reveal (plays once on load) - gentle even if reduced
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .fromTo('.cj-arrival-kicker', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8 }, 0.2)
        .fromTo('.cj-arrival-title .cj-line > span', { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: 0.1 }, 0.35)
        .fromTo('.cj-arrival-sub', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8 }, 0.9)
        .fromTo('.cj-door-frame', { opacity: 0, scale: 0.96, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: 'power2.out' }, 0.25)
        .fromTo('.cj-enter-cta', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7 }, 1.1)
        .fromTo('.cj-scroll-hint', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.3);

      if (reduced) {
        // Static but composed: show the door slightly open and reveal inside content.
        gsap.set('.cj-door-left', { xPercent: -28, rotateY: 18 });
        gsap.set('.cj-door-right', { xPercent: 28, rotateY: -18 });
        gsap.set('.cj-inside', { opacity: 1, pointerEvents: 'auto' });
        gsap.set('.cj-arrival-ui', { opacity: 1 });
        gsap.set('.cj-inside-content', { opacity: 1, y: 0, clearProps: 'filter' });
        gsap.set('.cj-scene-reveal', { opacity: 1, y: 0 });
        gsap.set('.cj-scene-arrival', { pointerEvents: 'auto' });
        gsap.set('.cj-inside-kicker', { opacity: 1, y: 0 });
        return;
      }

      // Ambient motion
      gsap.to('.cj-door-glow-pulse', { opacity: 0.9, scale: 1.08, duration: 3.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      gsap.to('.cj-scroll-hint-line', { y: 8, duration: 1.1, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      gsap.to('.cj-mark-spin', { rotate: 360, duration: 40, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: isMobile ? '+=280%' : '+=430%',
          pin: true,
          scrub: 1.1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // SCENE 1 -> 2: invitation fades, doors physically open (hinged)
      const doorOpen = isSmall ? 72 : isMobile ? 58 : 68;
      const doorSwing = isSmall ? 58 : isMobile ? 62 : 72;
      tl.to('.cj-arrival-ui', { opacity: 0, y: -60, duration: 0.55, ease: 'power2.in' }, 0)
        .to('.cj-door-left', { xPercent: -doorOpen, rotateY: -doorSwing, z: 30, duration: 1.35, ease: 'power3.inOut' }, 0.12)
        .to('.cj-door-right', { xPercent: doorOpen, rotateY: doorSwing, z: 30, duration: 1.35, ease: 'power3.inOut' }, 0.12)
        .to('.cj-door-frame', { scale: 1.04, duration: 1.2, ease: 'power1.inOut' }, 0.12)
        .to('.cj-door-glow-pulse', { opacity: 1, scale: 1.35, duration: 0.8, ease: 'power2.out' }, 0.28)
        .to('.cj-door-inner-glow', { opacity: 1, scale: 1.1, duration: 0.9, ease: 'power2.out' }, 0.2)
        .to('.cj-facade-copy', { opacity: 0, duration: 0.35 }, 0.1)
        .to('.cj-door-seam', { opacity: 0, duration: 0.18 }, 0.32)
        .to('.cj-scroll-hint', { opacity: 0, duration: 0.2 }, 0.05)
        .set('.cj-scene-arrival', { pointerEvents: 'none' }, 0.95);

      // SCENE 3: camera moves through the entrance
      tl.to('.cj-scene-arrival', { scale: isMobile ? 1.6 : 2.2, opacity: 0, duration: 1.1, ease: 'power2.in' }, 0.95)
        .set('.cj-inside', { pointerEvents: 'auto' }, 1.0)
        .to('.cj-inside', { opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.95)
        .fromTo('.cj-inside-tunnel', { scale: 0.55 }, { scale: 1, duration: 1.1, ease: 'power2.out' }, 0.95)
        .fromTo('.cj-inside-content', { opacity: 0, y: 70, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out' }, 1.25);

      // SCENE 4: brand reveal holds then gives way to details
      tl.to('.cj-inside-content .cj-inside-kicker', { opacity: 1, y: 0, duration: 0.4 }, 1.35)
        .fromTo('.cj-inside-title .cj-line > span', { yPercent: 115 }, { yPercent: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out' }, 1.35)
        .fromTo('.cj-inside-lead', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7 }, 1.7)
        .to('.cj-inside-content', { y: -40, opacity: 0, duration: 0.7, ease: 'power2.in' }, 2.45);

      // SCENE 5: experience reveal / key facts
      tl.fromTo('.cj-scene-reveal', { opacity: 0 }, { opacity: 1, duration: 0.55 }, 2.55)
        .fromTo('.cj-reveal-title .cj-line > span', { yPercent: 115 }, { yPercent: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out' }, 2.65)
        .fromTo('.cj-reveal-copy', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, 2.95)
        .fromTo('.cj-fact', { opacity: 0, y: 28 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.6, ease: 'power3.out' }, 3.05)
        .fromTo('.cj-reveal-cta', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, 3.35);

      // gentle drift on the inside video during the hold
      tl.to('.cj-inside-video-wrap', { scale: 1.08, duration: 2.8, ease: 'none' }, 1.0);

      // Soft settle (NO empty dark frame): keep the reveal/atmosphere visible
      // so the pinned section releases naturally into the next section.
      tl.to('.cj-reveal-footer', { opacity: 0, duration: 0.2, ease: 'power1.out' }, 3.9)
        .to('.cj-scene-reveal', { y: -10, duration: 0.6, ease: 'power1.inOut' }, 4.0)
        .to('.cj-inside-video-wrap', { scale: 1.08, duration: 0.6, ease: 'none' }, 4.0);
    }, root);

    return () => ctx.revert();
  }, { scope: root, dependencies: [reduced, isMobile] });

  const scrollToBooking = (e) => {
    e.preventDefault();
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  const scrollToEnter = (e) => {
    e.preventDefault();
    // Nudge the user into the pinned scroll sequence (door opens on scroll).
    const start = root.current?.offsetTop ?? 0;
    const target = start + window.innerHeight * 0.9;
    window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section className="cj" id="experience" ref={root} aria-label="Cinematic entrance to Urban Illusion Arena">
      <div className="cj-pin">
        {/* SCENE 1/2: ARRIVAL + DOOR */}
        <div className="cj-scene cj-scene-arrival">
          <div className="cj-facade" aria-hidden="true">
            <div className="cj-facade-sky" />
            <div className="cj-facade-stars" />
            <div className="cj-facade-ground" />
            <div className="cj-facade-glow cj-facade-glow--l" />
            <div className="cj-facade-glow cj-facade-glow--r" />
          </div>

          <div className="cj-arrival-ui container-shell">
            <p className="cj-arrival-kicker label">
              <span>Owerri, Imo State</span>
              <span className="cj-kicker-dot" aria-hidden="true" />
              <span>An immersive entertainment experience</span>
            </p>
            <h1 className="cj-arrival-title display">
              <span className="cj-line"><span>REALITY IS NOT</span></span>
              <span className="cj-line"><span>ALWAYS WHAT</span></span>
              <span className="cj-line cj-line--accent"><span>IT SEEMS<span className="cj-period">.</span></span></span>
            </h1>
            <p className="cj-arrival-sub">
              Step into a world where perception is challenged and fun takes a different dimension.
            </p>
          </div>

          <div className="cj-door-stage">
            <div className="cj-door-frame">
              <div className="cj-door-glow-pulse" aria-hidden="true" />
              <div className="cj-door-arch" aria-hidden="true">
                <span className="cj-arch-line cj-arch-line--l" />
                <span className="cj-arch-line cj-arch-line--r" />
                <span className="cj-arch-line cj-arch-line--t" />
              </div>

              <div className="cj-door-sign">
                <span className="cj-sign-top">Urban Luxury Interior presents</span>
                <span className="cj-sign-name">URBAN ILLUSION</span>
                <span className="cj-sign-sub">ARENA</span>
              </div>

              <div className="cj-doors" aria-hidden="true">
                <div className="cj-door-world" aria-hidden="true">
                  <img
                    src="/assets/videos/ambient-tunnel-poster.jpg"
                    alt=""
                    className="cj-door-world-video"
                    loading="eager"
                    decoding="async"
                  />
                  <div className="cj-door-world-overlay" />
                </div>
                <div className="cj-door cj-door-left">
                  <div className="cj-door-panel">
                    <div className="cj-door-panel-inner" />
                    <div className="cj-door-handle" />
                    <div className="cj-door-etch cj-door-etch--spiral" />
                    <div className="cj-door-edge" />
                  </div>
                </div>
                <div className="cj-door cj-door-right">
                  <div className="cj-door-panel">
                    <div className="cj-door-panel-inner" />
                    <div className="cj-door-handle" />
                    <div className="cj-door-etch cj-door-etch--spiral" />
                    <div className="cj-door-edge" />
                  </div>
                </div>
                <div className="cj-door-seam" />
                <div className="cj-door-inner-glow" />
              </div>

              <div className="cj-facade-copy">
                <p className="cj-facade-tagline">“{BUSINESS.tagline}”</p>
              </div>
            </div>

            <div className="cj-enter-cta">
              <a className="btn-primary cj-enter-btn" href="#about" onClick={scrollToEnter}>
                Scroll to enter <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <p className="cj-enter-note">Scroll to open the doors and step inside.</p>
            </div>
          </div>

          <div className="cj-scroll-hint" aria-hidden="true">
            <span>Scroll</span>
            <span className="cj-scroll-hint-track"><span className="cj-scroll-hint-line" /></span>
          </div>

          <div className="cj-corner cj-corner--tl" aria-hidden="true">09 MBARI ST / IKENEGBU</div>
          <div className="cj-corner cj-corner--br" aria-hidden="true">OWERRI / IMO STATE / NG</div>
        </div>

        {/* SCENE 3/4/5: INSIDE */}
        <div className="cj-scene cj-inside">
          <div className="cj-inside-tunnel" aria-hidden="true">
            <div className="cj-inside-video-wrap">
              <AmbientVideo
                src="/assets/videos/ambient-tunnel.mp4"
                poster="/assets/videos/ambient-tunnel-poster.jpg"
                className="cj-inside-video"
                priority
                ariaLabel="Illustrative immersive tunnel atmosphere footage"
              />
              <div className="cj-inside-video-overlay" />
              <div className="cj-inside-video-vignette" />
            </div>
            <div className="cj-inside-haze cj-inside-haze--a" />
            <div className="cj-inside-haze cj-inside-haze--b" />
          </div>

          <div className="cj-inside-content container-shell">
            <p className="cj-inside-kicker label">You have stepped inside</p>
            <h2 className="cj-inside-title display">
              <span className="cj-line"><span>WELCOME TO</span></span>
              <span className="cj-line cj-line--accent"><span>URBAN ILLUSION</span></span>
              <span className="cj-line"><span>ARENA<span className="cj-period">.</span></span></span>
            </h2>
            <p className="cj-inside-lead">
              A place in Owerri where perception bends, curiosity takes over, and ordinary moments become something to talk about.
            </p>
            <div className="cj-inside-brandmark" aria-hidden="true">
              <DoorMark />
            </div>
          </div>

          <div className="cj-scene-reveal container-shell">
            <div className="cj-reveal-layout">
              <div className="cj-reveal-left">
                <p className="label">The experience</p>
                <h2 className="cj-reveal-title display">
                  <span className="cj-line"><span>NOT JUST A PLACE.</span></span>
                  <span className="cj-line"><span>A <span className="cj-accent">FEELING.</span></span></span>
                </h2>
                <p className="cj-reveal-copy body-lg">
                  Built for the curious. Made for the people you bring with you. Urban Illusion Arena turns a simple outing into a shared moment of wonder.
                </p>
                <div className="cj-reveal-cta">
                  <a className="btn-primary" href="#booking" onClick={scrollToBooking}>
                    Plan your visit <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                  <p className="cj-reveal-note">Walk-ins welcome. Payment is made at the venue.</p>
                </div>
              </div>

              <div className="cj-reveal-right">
                <div className="cj-fact">
                  <span className="cj-fact-icon"><Ticket size={20} strokeWidth={1.5} aria-hidden="true" /></span>
                  <div>
                    <span className="cj-fact-label">Admission</span>
                    <strong className="cj-fact-value">₦15,000 <small>per person</small></strong>
                    <p className="cj-fact-note">Children under 2 enter free.</p>
                  </div>
                </div>
                <div className="cj-fact">
                  <span className="cj-fact-icon"><Clock3 size={20} strokeWidth={1.5} aria-hidden="true" /></span>
                  <div>
                    <span className="cj-fact-label">The visit</span>
                    <strong className="cj-fact-value">~ 1 hour <small>guided experience</small></strong>
                    <p className="cj-fact-note">Tue–Sat 10am–5pm · Sun 10am–6pm · Mon closed.</p>
                  </div>
                </div>
                <div className="cj-fact">
                  <span className="cj-fact-icon"><Users size={20} strokeWidth={1.5} aria-hidden="true" /></span>
                  <div>
                    <span className="cj-fact-label">Bring your people</span>
                    <strong className="cj-fact-value">Friends. Couples. Families.</strong>
                    <p className="cj-fact-note">Made for groups, dates, and curious minds of every age.</p>
                  </div>
                </div>
                <div className="cj-fact cj-fact--location">
                  <span className="cj-fact-icon"><MapPin size={20} strokeWidth={1.5} aria-hidden="true" /></span>
                  <div>
                    <span className="cj-fact-label">Find us</span>
                    <strong className="cj-fact-value cj-fact-value--address">{BUSINESS.addressLine}</strong>
                  </div>
                </div>
              </div>
            </div>
            <div className="cj-reveal-footer" aria-hidden="true">
              <span className="cj-reveal-footer-line" />
              <span className="cj-reveal-footer-text">Scroll to continue the journey</span>
              <ArrowDown size={16} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}







