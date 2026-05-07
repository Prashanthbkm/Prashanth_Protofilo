import React from 'react';

const Hero = () => {
  return (
    <section className="hero" id="home" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '140px 60px 80px',
      position: 'relative'
    }}>
      <div style={{ maxWidth: '900px' }}>
        <div style={{
          fontSize: '.7rem',
          letterSpacing: '.25em',
          textTransform: 'uppercase',
          color: 'var(--accent)',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          animation: 'fadeUp .8s .2s ease forwards'
        }}>
          <span style={{ display: 'inline-block', width: '40px', height: '1px', background: 'var(--accent)' }}></span>
          Open to SDE · Java Backend · Full-Stack Roles
        </div>
        <h1 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 'clamp(3.5rem, 9vw, 8rem)',
          fontWeight: 800,
          lineHeight: '.95',
          letterSpacing: '-.03em',
          marginBottom: '12px',
          animation: 'fadeUp .9s .35s ease forwards'
        }}>
          <span style={{ display: 'block', color: 'var(--text)' }}>Prashanth</span>
          <span style={{
            display: 'block',
            background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent2) 50%, var(--accent3) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>BKM</span>
        </h1>
        <p style={{
          fontFamily: "'Instrument Serif', serif",
          fontStyle: 'italic',
          fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)',
          color: 'var(--muted)',
          marginBottom: '32px',
          animation: 'fadeUp .9s .5s ease forwards'
        }}>
          Java & Full-Stack Developer · Spring Boot · React.js · AI Integrations
        </p>
        <p style={{
          fontSize: '.85rem',
          lineHeight: '1.9',
          color: 'var(--muted)',
          maxWidth: '520px',
          marginBottom: '48px',
          animation: 'fadeUp .9s .65s ease forwards'
        }}>
          Building scalable, data-driven applications with Java/Spring Boot, React.js & PostgreSQL.
          Passionate about clean code, performance engineering, and shipping production-ready software.
        </p>
        <div style={{
          display: 'flex',
          gap: '16px',
          flexWrap: 'wrap',
          animation: 'fadeUp .9s .8s ease forwards'
        }}>
          <a href="#projects" className="btn-primary" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
            color: '#000',
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: '.78rem',
            letterSpacing: '.1em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            padding: '14px 30px',
            borderRadius: '4px',
            transition: 'transform .2s, box-shadow .3s',
            boxShadow: '0 0 30px rgba(0,212,255,.3)'
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
            View My Work
          </a>
          <a href="mailto:prashanthbkm72@gmail.com" className="btn-secondary" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            border: '1px solid var(--border)',
            color: 'var(--text)',
            fontFamily: "'Syne', sans-serif",
            fontWeight: 600,
            fontSize: '.78rem',
            letterSpacing: '.1em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            padding: '14px 30px',
            borderRadius: '4px',
            transition: 'border-color .3s, background .3s',
            background: 'rgba(255,255,255,.02)'
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,12 2,6" />
            </svg>
            Get In Touch
          </a>
        </div>
      </div>
      <div style={{
        position: 'absolute',
        right: '80px',
        bottom: '80px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        animation: 'fadeIn 1s 1.2s ease forwards'
      }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: '2.2rem',
            fontWeight: 800,
            background: 'linear-gradient(135deg, var(--accent), var(--accent3))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>95%</div>
          <div style={{ fontSize: '.65rem', letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--muted)' }}>Load Time Reduction</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: '2.2rem',
            fontWeight: 800,
            background: 'linear-gradient(135deg, var(--accent), var(--accent3))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>6.2M+</div>
          <div style={{ fontSize: '.65rem', letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--moted)' }}>Records Processed</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: '2.2rem',
            fontWeight: 800,
            background: 'linear-gradient(135deg, var(--accent), var(--accent3))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>9</div>
          <div style={{ fontSize: '.65rem', letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--muted)' }}>GitHub Projects</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;