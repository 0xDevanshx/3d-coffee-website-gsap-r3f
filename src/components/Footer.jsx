import React from 'react';

const t = {
  ink:      '#2A0A08',
  coral:    '#D86A42',
  cupWhite: '#FFFBF5',
  cream:    '#D4B49D',
  subtitle: '#3D1A14',
};

export default function Footer() {
  return (
    <footer style={{
      position: 'relative',
      zIndex: 20,
      width: '100%',
      padding: '6rem 2rem 3.5rem',
      background: `linear-gradient(to bottom, ${t.cream}, #b99577)`,
      borderTop: `1px solid rgba(42,10,8,0.12)`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '1rem',
    }}>
      
      <button
        id="order-ahead-btn"
        style={{
          background: t.coral,
          color: t.cupWhite,
          fontFamily: '"General Sans", sans-serif',
          fontWeight: 700,
          fontSize: '1.1rem',
          padding: '1rem 2.5rem',
          borderRadius: 16,
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 8px 28px rgba(42,10,8,0.22)',
          transition: 'transform 0.2s, box-shadow 0.2s',
          letterSpacing: '0.02em',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'scale(1.05)';
          e.currentTarget.style.boxShadow = '0 12px 36px rgba(42,10,8,0.30)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 8px 28px rgba(42,10,8,0.22)';
        }}
      >
        Call Now · +91 63066 43877
      </button>

      
      <div style={{
        marginTop: '2.5rem',
        fontFamily: '"Space Mono", monospace',
        fontSize: '0.75rem',
        color: t.ink,
        textAlign: 'center',
        lineHeight: 2.2,
        letterSpacing: '0.05em',
      }}>
        <p style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: 4 }}>
          Evergreen Dining Cafe & Restaurant
        </p>
        <p>First Floor, Near BHU Hyderabad Gate</p>
        <p>Beside Navneeta Kunwar Public School, Susuwahi</p>
        <p>Varanasi — 221011</p>
        <p style={{ marginTop: 12 }}>Open Daily · 11:00 AM – 11:00 PM</p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1.5rem' }}>
          {['Instagram', 'Facebook', 'Google Maps'].map(s => (
            <a
              key={s}
              href="#"
              style={{
                color: t.ink,
                textDecoration: 'none',
                fontWeight: 700,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = t.coral}
              onMouseLeave={e => e.currentTarget.style.color = t.ink}
            >
              {s}
            </a>
          ))}
        </div>

        <p style={{ marginTop: '2.5rem', opacity: 0.55, fontSize: '0.65rem' }}>
          © 2026 Bean &amp; Brew · Evergreen Dining Cafe &amp; Restaurant
        </p>
      </div>
    </footer>
  );
}
