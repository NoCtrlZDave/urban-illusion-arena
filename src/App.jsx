import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Nav from './components/Nav.jsx';
import CinematicJourney from './components/CinematicJourney.jsx';
import About from './components/About.jsx';
import Gallery from './components/Gallery.jsx';
import Social from './components/Social.jsx';
import Tickets from './components/Tickets.jsx';
import Visit from './components/Visit.jsx';
import Finale from './components/Finale.jsx';
import Footer from './components/Footer.jsx';
import { usePrefersReducedMotion } from './hooks/useMedia.js';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    // Smooth scroll (Lenis) - skip for reduced motion
    let lenis;
    if (!reduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
        touchMultiplier: 1.5,
      });
      lenis.on('scroll', ScrollTrigger.update);
      const raf = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      lenis._raf = raf;
    }

    // refresh on load for images/fonts/layout
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    // delayed refresh passes to catch font swap/video metadata/layout settle
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 250);
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1000);

    // refresh when fonts are ready (prevents pin/trigger drift)
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh()).catch(() => {});
    }

    return () => {
      window.removeEventListener('load', onLoad);
      clearTimeout(t1);
      clearTimeout(t2);
      if (lenis) {
        gsap.ticker.remove(lenis._raf);
        lenis.destroy();
      }
      // Do NOT kill all ScrollTriggers globally on dependency flip in a way that breaks HMR;
      // this effect owns the page-level triggers created by children mount cycle.
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [reduced]);

  return (
    <div className="app">
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <div id="top" className="sr-only" aria-hidden="true" />
        <CinematicJourney />
        <About />
        <Gallery />
        <Social />
        <Tickets />
        <Visit />
        <Finale />
      </main>
      <Footer />
    </div>
  );
}

