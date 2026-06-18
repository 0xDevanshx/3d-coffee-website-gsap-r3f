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
      className="fact-section-container"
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
      
      <div 
        className="fact-giant-number"
        style={{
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
        className={`fact-card-wrapper ${alignRight ? 'fact-card-right' : 'fact-card-left'}`}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'translateY(-8px)';
          e.currentTarget.style.boxShadow = '0 20px 50px rgba(42,10,8,0.2)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 12px 40px rgba(42,10,8,0.14)';
        }}
        style={{ transition: 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)' }}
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
