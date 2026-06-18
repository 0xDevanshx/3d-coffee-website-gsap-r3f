import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';


const t = {
  ink:       '#2A0A08',   
  heading:   '#1C0604',   
  coral:     '#D86A42',   
  cream:     '#D4B49D',
  subtitle:  '#3D1A14',   
};

export default function Hero() {
  const titleRef     = useRef(null);
  const subtitleRef  = useRef(null);
  const scrollCueRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { scaleY: 0.85, opacity: 0, y: 30 },
        { scaleY: 1, opacity: 1, y: 0, duration: 0.8, ease: 'back.out(1.7)', delay: 0.4 }
      );
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.9 }
      );
      gsap.fromTo(
        scrollCueRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, delay: 1.4 }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      style={{
        position: 'relative', width: '100%', height: '100vh',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      
      <div
        ref={titleRef}
        style={{
          textAlign: 'center',
          transformOrigin: 'bottom center',
          willChange: 'transform, opacity',
          padding: '0 24px',
          zIndex: 5,
        }}
      >
        <h1
          style={{
            fontFamily: '"Fraunces Variable", serif',
            fontWeight: 900,
            fontSize: 'clamp(3rem, 10vw, 8rem)',
            lineHeight: 1.0,
            color: t.heading,
            letterSpacing: '-0.02em',
            margin: 0,
            textShadow: '0 2px 16px rgba(212,180,157,0.8)',
          }}
        >
          Bean & Brew
        </h1>
        <p
          ref={subtitleRef}
          style={{
            fontFamily: '"General Sans", sans-serif',
            fontWeight: 500,
            fontSize: 'clamp(0.85rem, 1.8vw, 1.15rem)',
            color: t.subtitle,
            marginTop: 16,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            textShadow: '0 1px 8px rgba(212,180,157,0.7)',
          }}
        >
          Couple Dining · Private Cabins · Multi-Cuisine
        </p>

        
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 8, marginTop: 20,
          pointerEvents: 'auto',
        }}>
          <span style={{
            fontFamily: '"Space Mono", monospace',
            fontSize: 13, fontWeight: 700, color: t.ink,
            background: 'rgba(255,251,245,0.65)',
            padding: '6px 14px', borderRadius: 20,
            backdropFilter: 'blur(8px)',
          }}>
            ★ 4.7 · 258 reviews
          </span>
        </div>
      </div>

      
      <div
        ref={scrollCueRef}
        style={{
          position: 'absolute', bottom: 48, display: 'flex',
          flexDirection: 'column', alignItems: 'center', gap: 8,
          opacity: 0, zIndex: 5,
        }}
      >
        <span style={{
          fontFamily: '"Space Mono", monospace',
          fontSize: 11, color: t.subtitle, fontWeight: 700,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          textShadow: '0 1px 6px rgba(212,180,157,0.8)',
        }}>
          Scroll
        </span>
        <div style={{
          width: 2, height: 48,
          background: `linear-gradient(to bottom, ${t.coral}, transparent)`,
          animation: 'scrollPulse 2s ease-in-out infinite',
        }} />
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%,100% { opacity:0.5; transform:scaleY(1); }
          50% { opacity:1; transform:scaleY(1.15); }
        }
      `}</style>
    </section>
  );
}
