import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X, MessageCircle } from 'lucide-react';
import { NAV, BUSINESS } from '../data.js';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = (href) => (e) => {
    e.preventDefault();
    setOpen(false);
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (window.location.hash !== href) {
      window.history.pushState(null, '', href);
    }
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior });
  };

  return (
    <>
      <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="site-nav-inner container-shell">
          <a href="#top" className="brand" onClick={go('#top')} aria-label="Urban Illusion Arena — back to top">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 44 44" width="44" height="44" fill="none">
                <defs>
                  <linearGradient id="spiralGrad" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#7FF2E6" />
                    <stop offset="0.55" stopColor="#2FD6C6" />
                    <stop offset="1" stopColor="#35A7FF" />
                  </linearGradient>
                </defs>
                <path d="M22 22 C22 18 27 18 27 22 C27 28 18 28 18 21 C18 12 31 12 31 22 C31 34 13 34 13 21 C13 7 36 7 36 22" stroke="url(#spiralGrad)" strokeWidth="2.2" strokeLinecap="round" transform="rotate(-18 22 22)" />
                <circle cx="22" cy="22" r="2.6" fill="#F2EEEA" />
              </svg>
            </span>
            <span className="brand-text">
              <strong>URBAN ILLUSION</strong>
              <small>ARENA</small>
            </span>
          </a>

          <nav className="nav-center" aria-label="Primary navigation">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={go(item.href)}
                className={`nav-link ${active === item.href.slice(1) ? 'is-active' : ''}`}
                aria-current={active === item.href.slice(1) ? 'true' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a className="nav-book" href="#booking" onClick={go('#booking')}>
              <MessageCircle size={16} strokeWidth={2} aria-hidden="true" />
              <span>Enquire</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
            <button
              className="nav-menu-btn"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            id="mobile-menu"
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mobile-menu-inner container-shell">
              <span className="label">Navigate the experience</span>
              <nav aria-label="Mobile navigation">
                {NAV.map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={go(item.href)}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.4 }}
                    className="mobile-link"
                  >
                    <span className="mobile-link-index">0{i + 1}</span>
                    {item.label}
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </motion.a>
                ))}
              </nav>
              <motion.a
                href="#booking"
                onClick={go('#booking')}
                className="btn-primary mobile-book-btn"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.4 }}
              >
                <MessageCircle size={17} aria-hidden="true" /> Plan your visit
              </motion.a>
              <div className="mobile-menu-foot">
                <span>{BUSINESS.addressLine}</span>
                <a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
