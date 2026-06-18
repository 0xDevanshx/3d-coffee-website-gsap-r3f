import React from 'react';

const t = {
  ink: '#2A0A08',
  coral: '#D86A42',
  cream: '#D4B49D',
};

export default function Header() {
  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      padding: '1.5rem 2.5rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 50,
      background: 'rgba(255, 251, 245, 0.4)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(42, 10, 8, 0.05)',
      transition: 'transform 0.3s ease',
    }}>
      <div style={{
        fontFamily: '"Fraunces Variable", serif',
        fontWeight: 900,
        fontSize: '1.4rem',
        color: t.ink,
        letterSpacing: '-0.02em',
        cursor: 'pointer',
      }}>
        Bean & Brew
      </div>

      <nav style={{
        display: 'flex',
        gap: '2rem',
        alignItems: 'center',
      }}>
        {['Menu', 'Story', 'Location'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="header-link"
            style={{
              fontFamily: '"General Sans", sans-serif',
              fontWeight: 500,
              fontSize: '0.9rem',
              color: t.ink,
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = t.coral}
            onMouseLeave={e => e.currentTarget.style.color = t.ink}
          >
            {item}
          </a>
        ))}
        
        <button
          style={{
            background: t.ink,
            color: '#FFFBF5',
            fontFamily: '"General Sans", sans-serif',
            fontWeight: 600,
            fontSize: '0.9rem',
            padding: '0.6rem 1.5rem',
            borderRadius: '2rem',
            border: 'none',
            cursor: 'pointer',
            transition: 'transform 0.2s, background 0.2s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.background = t.coral;
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.background = t.ink;
          }}
        >
          Book Table
        </button>
      </nav>

      {/* Hide standard links on mobile, keep button or hamburger (simplified here for demo) */}
      <style>{`
        @media (max-width: 768px) {
          .header-link { display: none !important; }
          header { padding: 1rem 1.5rem !important; }
        }
      `}</style>
    </header>
  );
}
