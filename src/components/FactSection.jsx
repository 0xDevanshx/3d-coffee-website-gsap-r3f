import React from 'react';


const t = {
  ink:      '#2A0A08',
  heading:  '#1C0604',
  coral:    '#D86A42',
  cream:    '#D4B49D',
  cupWhite: '#FFFBF5',
};

export default function FactSection({ number, text, alignRight = false, sectionId }) {
  return (
    <section
      id={sectionId}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: alignRight ? 'flex-end' : 'flex-start',
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      
      <div style={{
        position: 'absolute',
        top: '50%',
        [alignRight ? 'right' : 'left']: '2rem',
        transform: 'translateY(-50%)',
        fontFamily: '"Fraunces Variable", serif',
        fontWeight: 900,
        fontSize: 'clamp(10rem, 20vw, 18rem)',
        lineHeight: 1,
        color: t.heading,
        opacity: 0.06,
        userSelect: 'none',
        pointerEvents: 'none',
        zIndex: 0,
        letterSpacing: '-0.05em',
      }}>
        {number}
      </div>

      
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: 'min(480px, 90vw)',
          margin: alignRight ? '0 6% 0 auto' : '0 auto 0 6%',
          padding: '2.5rem',
          background: 'rgba(255,251,245,0.92)',       
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRadius: 20,
          border: `1px solid rgba(42,10,8,0.10)`,
          boxShadow: `0 12px 40px rgba(42,10,8,0.14)`,
          pointerEvents: 'auto',
        }}
      >
        
        <span style={{
          display: 'block',
          fontFamily: '"Space Mono", monospace',
          fontSize: 12,
          fontWeight: 700,
          color: t.coral,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          marginBottom: 20,
        }}>
          Fact {number}
        </span>

        
        <p style={{
          fontFamily: '"General Sans", sans-serif',
          fontWeight: 500,
          fontSize: 'clamp(1.05rem, 2vw, 1.35rem)',
          color: t.ink,
          lineHeight: 1.7,
          margin: 0,
        }}>
          {text}
        </p>
      </div>
    </section>
  );
}
