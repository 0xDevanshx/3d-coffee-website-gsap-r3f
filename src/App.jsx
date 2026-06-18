import React, { useEffect, useRef, Suspense } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Hero from './components/Hero';
import FactSection from './components/FactSection';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import { scrollState } from './store/scrollState';

gsap.registerPlugin(ScrollTrigger);

const MascotCanvas = React.lazy(() => import('./components/MascotCanvas'));

const facts = [
  {
    num: '01',
    text: 'Cozy private cabins and couple booths designed for intimate dining — warm lighting, aesthetic decor, and comfortable seating make every meal feel special.',
  },
  {
    num: '02',
    text: 'We serve delicious multi-cuisine dishes in a calm, AC environment — from paneer cheese burgers with tangy overloaded flavours to creamy cold coffees topped with ice cream.',
  },
  {
    num: '03',
    text: 'Located on the first floor near BHU Hyderabad Gate, Varanasi — the perfect spot for BHU students, families, and couples seeking a quiet dinner or casual hangout.',
  },
  {
    num: '04',
    text: 'Open 7 days a week, 11 AM to 11 PM — whether it\'s a lazy Sunday brunch or a weekday dinner date, Evergreen is always ready for you.',
  },
];

function App() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Force scroll to top on reload so preloader animation starts correctly
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    lenis.on('scroll', (e) => {
      scrollState.globalProgress = e.progress;
      ScrollTrigger.update();
    });
    const ticker = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        const sections = gsap.utils.toArray('.fact-pin');
        sections.forEach((section) => {
          ScrollTrigger.create({
            trigger: section,
            start: 'top top',
            end: '+=100%',
            pin: true,
          });
        });
      }
    }, containerRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ position: 'relative', width: '100%', minHeight: '100vh', overflowX: 'hidden' }}
    >
      <Preloader />
      
      <div
        style={{
          position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        }}
      >
        <Suspense fallback={
          <div style={{
            position: 'absolute', inset: 0, display: 'flex',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              width: 100, height: 100, borderRadius: '50%',
              background: 'rgba(239,141,103,0.2)',
              animation: 'pulse 1.5s ease-in-out infinite',
            }} />
          </div>
        }>
          <MascotCanvas />
        </Suspense>
      </div>

      <div className="hero-section">
        <Hero />
      </div>

      {facts.map((f, i) => (
        <div key={i} className="fact-pin">
          <FactSection
            sectionId={`fact-${i + 1}`}
            number={f.num}
            text={f.text}
            alignRight={i % 2 !== 0}
          />
        </div>
      ))}

      <Footer />
    </div>
  );
}

export default App;
