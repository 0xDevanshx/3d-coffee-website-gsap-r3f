import React, { useEffect, useRef, useState } from 'react';
import { useProgress } from '@react-three/drei';
import gsap from 'gsap';

export default function Preloader() {
  const { progress, active } = useProgress();
  const containerRef = useRef(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // If progress reaches 100 or is no longer active (loaded), fade out
    if (progress === 100 || (!active && progress > 0)) {
      // Add slight delay to ensure smooth transition
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 0.8,
        delay: 0.5,
        ease: 'power2.inOut',
        onComplete: () => setHidden(true),
      });
    }
  }, [progress, active]);

  if (hidden) return null;

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#D4B49D', // cream background
        zIndex: 99999, // Above everything
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <h2 style={{
        fontFamily: '"Fraunces Variable", serif',
        fontWeight: 900,
        fontSize: '2rem',
        color: '#2A0A08',
        marginBottom: '2rem',
        letterSpacing: '-0.02em',
      }}>
        Bean & Brew
      </h2>
      
      {/* Loading Bar Container */}
      <div style={{
        width: '200px',
        height: '4px',
        backgroundColor: 'rgba(42, 10, 8, 0.1)',
        borderRadius: '2px',
        overflow: 'hidden',
      }}>
        {/* Loading Bar Fill */}
        <div style={{
          width: `${progress}%`,
          height: '100%',
          backgroundColor: '#D86A42', // coral
          transition: 'width 0.2s ease-out',
        }} />
      </div>
      
      <p style={{
        marginTop: '1rem',
        fontFamily: '"Space Mono", monospace',
        fontSize: '0.8rem',
        color: '#3D1A14',
        fontWeight: 700,
      }}>
        {Math.round(progress)}%
      </p>
    </div>
  );
}
