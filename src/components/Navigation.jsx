import React from 'react';

const Navigation = () => {
  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '18px 60px',
      background: 'rgba(4,6,8,0.7)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border)'
    }}>
      <div style={{
        fontFamily: "'Syne', sans-serif",
        fontWeight: 800,
        fontSize: '1.1rem',
        letterSpacing: '.05em',
        background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        PBKM
      </div>
      <ul style={{
        display: 'flex',
        gap: '32px',
        listStyle: 'none'
      }}>
        {['About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'].map(item => (
          <li key={item}>
            <a
              href={`#${item.toLowerCase()}`}
              style={{
                color: 'var(--muted)',
                textDecoration: 'none',
                fontSize: '.72rem',
                letterSpacing: '.12em',
                textTransform: 'uppercase',
                transition: 'color .3s'
              }}
              onMouseEnter={(e) => e.target.style.color = 'var(--accent)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--muted)'}
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        style={{
          background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
          color: '#000',
          fontWeight: 600,
          padding: '8px 20px',
          borderRadius: '4px',
          textDecoration: 'none',
          fontSize: '.72rem',
          letterSpacing: '.12em',
          textTransform: 'uppercase'
        }}
      >
        Hire Me
      </a>
    </nav>
  );
};

export default Navigation;