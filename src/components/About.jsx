import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { Sparkles, Eye, Users } from 'lucide-react';
import { BUSINESS } from '../data.js';
import { usePrefersReducedMotion } from '../hooks/useMedia.js';
import AmbientVideo from './AmbientVideo.jsx';

const pillars = [
  { n: '01', icon: Eye, title: 'Perception, playful.', text: 'An experience built around the simple thrill of not quite believing what is in front of you.' },
  { n: '02', icon: Sparkles, title: 'Fun, amplified.', text: 'A space made for curiosity, laughter and the kind of moments that outlive the visit.' },
  { n: '03', icon: Users, title: 'Better together.', text: 'Made for families, couples, friends and social groups who want more than the ordinary.' },
];

export default function About() {
  const root = useRef(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(() => {
    if (reduced) return;
    gsap.fromTo('.about-title .line > span', { yPercent: 110 }, {
      yPercent: 0, stagger: 0.12, duration: 1.05, ease: 'power3.out',
      scrollTrigger: { trigger: '.about-title', start: 'top 82%' },
    });
    gsap.fromTo('.about-lede', { opacity: 0, y: 30 }, {
      opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: '.about-lede', start: 'top 85%' },
    });
    gsap.fromTo('.about-pillar', { opacity: 0, y: 48 }, {
      opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: '.about-pillars', start: 'top 82%' },
    });
    gsap.fromTo('.about-media-frame', { opacity: 0, y: 40, scale: 0.98 }, {
      opacity: 1, y: 0, scale: 1, duration: 1.1, ease: 'power3.out',
      scrollTrigger: { trigger: '.about-media-frame', start: 'top 82%' },
    });
    gsap.to('.about-media-parallax', {
      yPercent: -10, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  }, { scope: root, dependencies: [reduced] });

  return (
    <section id="about" className="about section-pad" ref={root}>
      <div className="container-shell">
        <div className="about-top">
          <div className="about-title-wrap">
            <span className="label">02 / Introducing the arena</span>
            <h2 className="about-title display">
              <span className="line"><span>STEP OUT OF</span></span>
              <span className="line"><span>THE <em>ORDINARY.</em></span></span>
            </h2>
          </div>
          <div className="about-media-col">
            <figure className="about-media-frame">
              <div className="about-media-parallax">
                <AmbientVideo
                  src="/assets/videos/ambient-laser-room.mp4"
                  poster="/assets/videos/ambient-laser-room-poster.jpg"
                  className="about-media-video"
                  ariaLabel="Illustrative immersive light-room atmosphere footage"
                />
              </div>
              <div className="about-media-overlay" aria-hidden="true" />
              <div className="about-media-frame-line about-media-frame-line--t" aria-hidden="true" />
              <div className="about-media-frame-line about-media-frame-line--b" aria-hidden="true" />
              <figcaption className="about-media-caption">
                <span className="about-media-caption-tag">Atmosphere</span>
                <span className="about-media-caption-text">Illustrative immersive footage</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="about-bottom">
          <div className="about-lede">
            <p className="body-lg">
              <strong>Urban Illusion Arena</strong> is an immersive entertainment destination in the heart of Owerri - a place where the familiar bends, the unexpected delights, and every visit feels like stepping into another reality.
            </p>
            <p className="body-lg about-lede-second">
              Created by <strong>{BUSINESS.operator}</strong>, the arena is built around one idea: experience the brand before you ever walk through the door.
            </p>
          </div>
          <div className="about-pillars">
            {pillars.map((p) => (
              <article className="about-pillar" key={p.n}>
                <div className="pillar-head">
                  <span className="pillar-num">{p.n}</span>
                  <p.icon size={20} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
      <div className="about-marquee" aria-hidden="true">
        <div className="about-marquee-inner">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i}>LOST IN ILLUSION <i>•</i> FOUND IN FUN <i>•</i> </span>
          ))}
        </div>
      </div>
    </section>
  );
}
