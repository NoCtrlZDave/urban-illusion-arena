import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { X, ArrowLeft, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/useMedia.js';
import AmbientVideo from './AmbientVideo.jsx';

gsap.registerPlugin(ScrollTrigger);

const items = [
  {
    id: 'v01',
    index: '01',
    src: '/assets/videos/ambient-tunnel.mp4',
    poster: '/assets/videos/ambient-tunnel-poster.jpg',
    title: 'The Illusion Tunnel',
    note: 'Illustrative immersive atmosphere footage (stock). Not actual Urban Illusion Arena footage.',
    alt: 'A glowing geometric tunnel of colored light, representing an immersive illusion environment',
  },
  {
    id: 'v02',
    index: '02',
    src: '/assets/videos/ambient-laser-room.mp4',
    poster: '/assets/videos/ambient-laser-room-poster.jpg',
    title: 'Light & Perception',
    note: 'Illustrative immersive atmosphere footage (stock). Not actual Urban Illusion Arena footage.',
    alt: 'Laser lights cutting through a dark room, representing an interactive light installation',
  },
  {
    id: 'v03',
    index: '03',
    src: '/assets/videos/ambient-neon-sparkles.mp4',
    poster: '/assets/videos/ambient-neon-sparkles-poster.jpg',
    title: 'Moments That Glow',
    note: 'Illustrative immersive atmosphere footage (stock). Not actual Urban Illusion Arena footage.',
    alt: 'Neon light sparkles moving through darkness, representing a vivid immersive atmosphere',
  },
  {
    id: 'v04',
    index: '04',
    src: '/assets/videos/ambient-light-show.mp4',
    poster: '/assets/videos/ambient-light-show-poster.jpg',
    title: 'Electric Atmosphere',
    note: 'Illustrative immersive atmosphere footage (stock). Not actual Urban Illusion Arena footage.',
    alt: 'A dramatic light show with beams and color, representing an immersive entertainment environment',
  },
];

export default function Gallery() {
  const root = useRef(null);
  const dialogRef = useRef(null);
  const returnFocusRef = useRef(null);
  const lightboxVideoRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(null);
  const [muted, setMuted] = useState(true);

  const closeLightbox = useCallback(() => {
    if (lightboxVideoRef.current) lightboxVideoRef.current.pause();
    setActive(null);
  }, []);
  const next = useCallback(() => setActive((i) => (i === null ? 0 : (i + 1) % items.length)), []);
  const prev = useCallback(() => setActive((i) => (i === null ? 0 : (i - 1 + items.length) % items.length)), []);

  useEffect(() => {
    if (active === null) return undefined;
    dialogRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      returnFocusRef.current?.focus?.();
    };
  }, [active, closeLightbox, next, prev]);

  // When switching slides, load/play the new video
  useEffect(() => {
    if (active === null) return;
    const v = lightboxVideoRef.current;
    if (!v) return;
    v.muted = muted;
    v.load();
    const p = v.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  }, [active, muted]);

  const openLightbox = (index) => {
    returnFocusRef.current = document.activeElement;
    setActive(index);
  };

  useGSAP(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      const headTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: '.gallery-head', start: 'top 78%', once: true },
      });
      headTl.fromTo('.gallery-label', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, immediateRender: false })
        .fromTo('.gallery-head .line > span', { yPercent: 115 }, { yPercent: 0, stagger: 0.1, duration: 1, immediateRender: false }, 0.05)
        .fromTo('.gallery-head-note', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, immediateRender: false }, 0.2);

      ScrollTrigger.batch('.gallery-card', {
        start: 'top 86%',
        once: true,
        onEnter: (batch) => gsap.to(batch,
          { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', overwrite: true, startAt: { autoAlpha: 0, y: 50 } }
        ),
      });

      gsap.utils.toArray('.gallery-card').forEach((card) => {
        const media = card.querySelector('.gallery-media');
        if (media) gsap.fromTo(media, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, { scope: root, dependencies: [reduced] });

  const activeItem = active === null ? null : items[active];

  return (
    <section id="gallery" className="gallery section-pad" ref={root}>
      <div className="container-shell">
        <div className="gallery-head">
          <div>
            <span className="label gallery-label">03 / Visual discovery</span>
            <h2 className="display">
              <span className="line"><span>A GLIMPSE INTO</span></span>
              <span className="line"><span>THE <em>UNEXPECTED.</em></span></span>
            </h2>
          </div>
          <div className="gallery-head-note">
            <p>Cinematic atmosphere footage showing the kind of immersive, light-filled experiences Urban Illusion Arena is built around.</p>
            <span>Illustrative stock footage &bull; not actual venue footage</span>
          </div>
        </div>

        <div className="gallery-grid gallery-grid--video">
          {items.map((item, index) => (
            <figure className={`gallery-card gallery-card--video ${index === 0 || index === 3 ? 'gallery-card--wide' : ''}`} key={item.id}>
              <button className="gallery-open" onClick={() => openLightbox(index)} aria-label={`Open video: ${item.title}`}>
                <span className="gallery-media">
                  <AmbientVideo
                    src={item.src}
                    poster={item.poster}
                    className="gallery-video"
                    ariaLabel={item.alt}
                  />
                </span>
                <span className="gallery-video-scrim" aria-hidden="true" />
                <span className="gallery-index">{item.index}</span>
                <span className="gallery-play-badge" aria-hidden="true">
                  <span className="gallery-play-badge-dot" />
                  <span>View</span>
                </span>
                <figcaption>
                  <strong>{item.title}</strong>
                  <small>Illustrative atmosphere</small>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>

        <p className="gallery-disclaimer">
          <span className="gallery-disclaimer-mark" aria-hidden="true" />
          Visuals shown are licensed stock footage selected to represent the immersive experience mood. They are not photographs or videos of the actual Urban Illusion Arena venue.
        </p>
      </div>

      {activeItem && (
        <div
          ref={dialogRef}
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Video viewer: ${activeItem.title}`}
          onClick={closeLightbox}
          tabIndex={-1}
        >
          <button className="lightbox-close" onClick={closeLightbox} aria-label="Close viewer"><X size={24} /></button>
          <div className="lightbox-stage lightbox-stage--video" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-media">
              <video
                ref={lightboxVideoRef}
                key={activeItem.id}
                className="lightbox-video"
                src={activeItem.src}
                poster={activeItem.poster}
                muted={muted}
                loop
                playsInline
                autoPlay
                controls
                preload="metadata"
              />
            </div>
            <div className="lightbox-caption">
              <span>{activeItem.index} / 0{items.length}</span>
              <h3>{activeItem.title}</h3>
              <p>{activeItem.note}</p>
            </div>
          </div>
          <div className="lightbox-controls" onClick={(e) => e.stopPropagation()}>
            <button onClick={prev} aria-label="Previous video"><ArrowLeft size={20} /></button>
            <button onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute video' : 'Mute video'} aria-pressed={!muted}>
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <button onClick={next} aria-label="Next video"><ArrowRight size={20} /></button>
          </div>
        </div>
      )}
    </section>
  );
}



