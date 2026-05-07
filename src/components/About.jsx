import React from 'react';

const About = () => {
  return (
    <section id="about">
      <div className="section-label">Who I Am</div>
      <h2 className="section-title reveal">About Me</h2>
      <div className="about-grid" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1.2fr',
        gap: '80px',
        alignItems: 'center'
      }}>
        <div className="about-card reveal" style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '48px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '3px',
            background: 'linear-gradient(90deg, var(--accent), var(--accent2), var(--accent3))'
          }}></div>
          <div style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '24px'
          }}>
            <div style={{
              width: '92px',
              height: '92px',
              borderRadius: '50%',
              background: 'var(--bg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: "'Syne', sans-serif",
              fontSize: '2rem',
              fontWeight: 800,
              color: 'var(--accent)'
            }}>PB</div>
          </div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.4rem', fontWeight: 800, marginBottom: '4px' }}>Prashanth BKM</div>
          <div style={{ fontSize: '.75rem', color: 'var(--accent)', marginBottom: '20px' }}>Java & Full-Stack Developer</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontSize: '.78rem', color: 'var(--muted)', display: 'flex', gap: '10px', alignItems: 'center' }}><span style={{ color: 'var(--accent)' }}>📍</span> Bangalore, Karnataka</div>
            <div style={{ fontSize: '.78rem', color: 'var(--muted)', display: 'flex', gap: '10px', alignItems: 'center' }}><span style={{ color: 'var(--accent)' }}>📞</span> +91-8123885939</div>
            <div style={{ fontSize: '.78rem', color: 'var(--muted)', display: 'flex', gap: '10px', alignItems: 'center' }}><span style={{ color: 'var(--accent)' }}>✉️</span> prashanthbkm72@gmail.com</div>
            <div style={{ fontSize: '.78rem', color: 'var(--muted)', display: 'flex', gap: '10px', alignItems: 'center' }}><span style={{ color: 'var(--accent)' }}>🎓</span> B.E. CSE — CGPA 8.0 · MVJ College of Engineering</div>
          </div>
          <div style={{ marginTop: '24px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <a href="https://www.linkedin.com/in/prashanth-b-k-m-914773211/" target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '8px 14px', fontSize: '.68rem' }}>LinkedIn</a>
            <a href="https://github.com/Prashanthbkm" target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '8px 14px', fontSize: '.68rem' }}>GitHub</a>
            <a href="https://leetcode.com/u/prashanthbkm72/" target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '8px 14px', fontSize: '.68rem' }}>LeetCode</a>
          </div>
        </div>
        <div className="about-text reveal">
          <p style={{ fontSize: '.88rem', lineHeight: '2', color: 'var(--muted)', marginBottom: '16px' }}>
            I'm a <span style={{ color: 'var(--accent)' }}>Java & Full-Stack Developer</span> with 3+ months of internship experience building and deploying production-grade applications using <span style={{ color: 'var(--accent)' }}>Spring Boot</span> and <span style={{ color: 'var(--accent)' }}>React.js</span>.
          </p>
          <p style={{ fontSize: '.88rem', lineHeight: '2', color: 'var(--muted)', marginBottom: '16px' }}>
            At Amossis, I independently resolved a critical production bottleneck — a <span style={{ color: 'var(--accent)' }}>60-second data load</span> that I reduced by <span style={{ color: 'var(--accent)' }}>95%</span> through server-side pagination and SQL query optimisation on 6.2M+ records. I believe great engineering means shipping reliable, performant systems.
          </p>
          <p style={{ fontSize: '.88rem', lineHeight: '2', color: 'var(--muted)', marginBottom: '16px' }}>
            I love integrating <span style={{ color: 'var(--accent)' }}>AI capabilities</span> into real products — from Google Gemini conversational KPI dashboards to OpenAI-powered travel recommendations. I also have hands-on experience with <span style={{ color: 'var(--accent)' }}>NLP / deep learning</span> (TensorFlow, Keras).
          </p>
          <div style={{
            background: 'rgba(0,212,255,.05)',
            border: '1px solid rgba(0,212,255,.15)',
            borderRadius: '8px',
            padding: '20px 24px',
            marginTop: '24px',
            fontSize: '.8rem',
            lineHeight: '1.7',
            color: 'var(--muted)'
          }}>
            <strong style={{ color: 'var(--accent3)' }}>🎯 Actively seeking</strong> full-time SDE, Java Backend, or Full-Stack roles where I can contribute to high-impact, data-driven products and grow with an exceptional engineering team.
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;