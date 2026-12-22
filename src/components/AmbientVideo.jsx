import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useMedia.js';

export default function AmbientVideo({
  src,
  poster,
  className = '',
  priority = false,
  active = true,
  playbackRate = 1,
  ariaLabel,
}) {
  const ref = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [shouldLoad, setShouldLoad] = useState(priority);
  const [inView, setInView] = useState(priority);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (priority) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setInView(visible);
        if (visible) setShouldLoad(true);
      },
      { rootMargin: '220px 0px', threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [priority]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (prefersReducedMotion) {
      el.pause();
      return undefined;
    }
    if (shouldLoad && inView && active) {
      el.playbackRate = playbackRate;
      const p = el.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } else {
      el.pause();
    }
    return undefined;
  }, [shouldLoad, inView, active, prefersReducedMotion, playbackRate]);

  // Pause if tab hidden (saves CPU/battery)
  useEffect(() => {
    const onVis = () => {
      const el = ref.current;
      if (!el) return;
      if (document.hidden) {
        el.pause();
      } else if (!prefersReducedMotion && inView && active) {
        const p = el.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [prefersReducedMotion, inView, active]);

  if (prefersReducedMotion) {
    return (
      <div
        className={`ambient-video ambient-video--reduced ${className}`}
        aria-label={ariaLabel || 'Cinematic atmosphere'}
        role="img"
        style={poster ? { backgroundImage: `url(${poster})` } : undefined}
      />
    );
  }

  return (
    <video
      ref={ref}
      className={`ambient-video ${className}`}
      muted
      loop
      playsInline
      autoPlay={priority}
      preload={priority ? 'metadata' : 'none'}
      poster={poster}
      aria-label={ariaLabel || 'Cinematic atmospheric video'}
      disablePictureInPicture
      controls={false}
    >
      {shouldLoad ? <source src={src} type="video/mp4" /> : null}
    </video>
  );
}
