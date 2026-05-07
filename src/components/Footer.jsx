import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '32px 60px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '.72rem',
      color: 'var(--muted)'
    }}>
      <div style={{
        fontFamily: "'Syne', sans-serif",
        fontWeight: 800,
        background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>PRASHANTH BKM</div>
      <div>Java & Full-Stack Developer · Open to SDE Roles</div>
      <div>Built with ❤️ from Bangalore</div>
    </footer>
  );
};

export default Footer;