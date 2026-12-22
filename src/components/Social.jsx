import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Baby, Heart, Users } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/useMedia.js';
import AmbientVideo from './AmbientVideo.jsx';

gsap.registerPlugin(ScrollTrigger);

const audiences = [
  { icon: Users, title: 'Friends', text: 'Turn an ordinary hangout into a story you will retell.' },
  { icon: Heart, title: 'Couples', text: 'A different kind of date - curious, playful, memorable.' },
  { icon: Baby, title: 'Families', text: 'A shared sense of wonder for the young and the young at heart.' },
];

export default function Social() {
  const root = useRef(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: root.current, start: 'top 74%', once: true },
      });
      tl.fromTo('.social-label', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, immediateRender: false })
        .fromTo('.social-title', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.0, immediateRender: false }, 0.05)
        .fromTo('.social-sub', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, immediateRender: false }, 0.2)
        .fromTo('.social-audience', { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.75, immediateRender: false }, 0.35)
        .fromTo('.social-video-frame', { autoAlpha: 0, y: 30, scale: 0.985 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1.0, immediateRender: false }, 0.2);

      gsap.to('.social-video-parallax', {
        yPercent: -10, ease: 'none',
        scrollTrigger: { trigger: '.social-video-frame', start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, { scope: root, dependencies: [reduced] });

  return (
    <section className="social" ref={root}>
      <div className="social-bg" aria-hidden="true">
        <div className="social-glow" />
        <div className="grain" />
      </div>
      <div className="container-shell social-inner">
        <div className="social-layout">
          <div className="social-head">
            <span className="label social-label">04 / The social experience</span>
            <h2 className="social-title display">BETTER EXPERIENCES<br /><em>ARE SHARED.</em></h2>
            <p className="body-lg social-sub">The best moments are the ones you turn to each other and say, "did you see that?" Bring your people.</p>
            <div className="social-grid">
              {audiences.map((a, i) => (
                <article className="social-audience" key={a.title}>
                  <div className="social-audience-top">
                    <span>0{i + 1}</span>
                    <a.icon size={26} strokeWidth={1.4} aria-hidden="true" />
                  </div>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </article>
              ))}
            </div>
          </div>

          <figure className="social-video-frame">
            <div className="social-video-parallax">
              <AmbientVideo
                src="/assets/videos/social-friends-party.mp4"
                poster="/assets/videos/social-friends-party-poster.jpg"
                className="social-video"
                ariaLabel="Illustrative footage of friends enjoying a vibrant night out together"
              />
            </div>
            <div className="social-video-overlay" aria-hidden="true" />
            <div className="social-video-frame-line" aria-hidden="true" />
            <figcaption className="social-video-caption">
              <span className="social-video-caption-tag">Shared moments</span>
              <span className="social-video-caption-text">Illustrative stock footage &bull; not the actual venue</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

