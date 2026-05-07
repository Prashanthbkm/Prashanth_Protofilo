import React from 'react';

const Contact = () => {
  return (
    <section id="contact">
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.2fr 1fr',
        gap: '60px',
        alignItems: 'center'
      }}>
        <div className="reveal">
          <div className="section-label">Let's Work Together</div>
          <h2 style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontStyle: 'italic',
            lineHeight: '1.2',
            marginBottom: '24px'
          }}>Ready to build something<br /><span style={{
            background: 'linear-gradient(135deg, var(--accent), var(--accent3))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>extraordinary?</span></h2>
          <p style={{
            fontSize: '.84rem',
            lineHeight: '1.9',
            color: 'var(--muted)',
            marginBottom: '40px'
          }}>Looking for SDE, Java Backend, or Full-Stack roles. Whether it's a full-time position, freelance collaboration, or just a conversation — I'd love to hear from you.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <a href="mailto:prashanthbkm09@gmail.com" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              color: 'var(--muted)',
              textDecoration: 'none',
              fontSize: '.82rem',
              padding: '14px 20px',
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              transition: 'all .3s'
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'rgba(0,212,255,.1)',
                border: '1px solid rgba(0,212,255,.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem'
              }}>✉️</div>
              <span>prashanthbkm09@gmail.com</span>
            </a>
            <a href="https://www.linkedin.com/in/prashanth-b-k-m-914773211/" target="_blank" rel="noreferrer" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              color: 'var(--muted)',
              textDecoration: 'none',
              fontSize: '.82rem',
              padding: '14px 20px',
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              transition: 'all .3s'
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'rgba(0,212,255,.1)',
                border: '1px solid rgba(0,212,255,.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem'
              }}>💼</div>
              <span>linkedin.com/in/prashanth-b-k-m</span>
            </a>
            <a href="https://github.com/Prashanthbkm" target="_blank" rel="noreferrer" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              color: 'var(--muted)',
              textDecoration: 'none',
              fontSize: '.82rem',
              padding: '14px 20px',
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              transition: 'all .3s'
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'rgba(0,212,255,.1)',
                border: '1px solid rgba(0,212,255,.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem'
              }}>⌨️</div>
              <span>github.com/Prashanthbkm</span>
            </a>
            <a href="https://leetcode.com/u/prashanthbkm72/" target="_blank" rel="noreferrer" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              color: 'var(--muted)',
              textDecoration: 'none',
              fontSize: '.82rem',
              padding: '14px 20px',
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              transition: 'all .3s'
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'rgba(0,212,255,.1)',
                border: '1px solid rgba(0,212,255,.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem'
              }}>🧩</div>
              <span>leetcode.com/u/prashanthbkm72</span>
            </a>
          </div>
        </div>
        <div className="contact-info-box reveal" style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '40px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '.72rem',
            letterSpacing: '.12em',
            textTransform: 'uppercase',
            color: 'var(--accent3)',
            marginBottom: '20px'
          }}>
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: 'var(--accent3)',
              animation: 'pulse 2s ease infinite'
            }}></div>
            Open to Opportunities
          </div>
          <div style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: '.9rem',
            fontWeight: 700,
            color: 'var(--text)',
            wordBreak: 'break-all',
            marginBottom: '8px'
          }}>prashanthbkm09@gmail.com</div>
          <a href="mailto:prashanthbkm09@gmail.com" className="btn-primary" style={{ display: 'inline-flex', marginBottom: '20px' }}>✉️ Send a Message</a>
          <div style={{
            marginTop: '16px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '.75rem',
            color: 'var(--muted)',
            background: 'rgba(255,255,255,.04)',
            border: '1px solid var(--border)',
            padding: '8px 16px',
            borderRadius: '20px'
          }}>📍 Bangalore, Karnataka, India</div>
        </div>
      </div>
      <style>
        {`
          @keyframes pulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(0,255,178,.4); }
            50% { box-shadow: 0 0 0 8px rgba(0,255,178,0); }
          }
        `}
      </style>
    </section>
  );
};

export default Contact;