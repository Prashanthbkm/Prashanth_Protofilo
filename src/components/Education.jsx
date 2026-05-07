import React from 'react';

const Education = () => {
  return (
    <section id="education">
      <div className="section-label">Academic Background</div>
      <h2 className="section-title reveal">Education & Certifications</h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '24px'
      }} className="reveal">
        <div style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '36px',
          transition: 'border-color .3s'
        }}>
          <div style={{ fontSize: '1.8rem', marginBottom: '16px' }}>🎓</div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '1rem', fontWeight: 700, marginBottom: '6px', color: 'var(--text)' }}>B.E. — Computer Science & Engineering</div>
          <div style={{ fontSize: '.78rem', color: 'var(--muted)', marginBottom: '4px' }}>MVJ College of Engineering, Bangalore</div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '12px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '.68rem', padding: '4px 12px', borderRadius: '3px', background: 'rgba(0,255,178,.1)', border: '1px solid rgba(0,255,178,.2)', color: 'var(--accent3)' }}>CGPA: 8.0</span>
            <span style={{ fontSize: '.68rem', padding: '4px 12px', borderRadius: '3px', background: 'rgba(255,255,255,.05)', border: '1px solid var(--border)', color: 'var(--muted)' }}>2023 – 2026</span>
          </div>
        </div>
        <div style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '36px',
          transition: 'border-color .3s'
        }}>
          <div style={{ fontSize: '1.8rem', marginBottom: '16px' }}>📚</div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '1rem', fontWeight: 700, marginBottom: '6px', color: 'var(--text)' }}>Diploma — Computer Science & Engineering</div>
          <div style={{ fontSize: '.78rem', color: 'var(--muted)', marginBottom: '4px' }}>T M A E Society Polytechnic, Hospet</div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '12px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '.68rem', padding: '4px 12px', borderRadius: '3px', background: 'rgba(0,255,178,.1)', border: '1px solid rgba(0,255,178,.2)', color: 'var(--accent3)' }}>CGPA: 8.17</span>
            <span style={{ fontSize: '.68rem', padding: '4px 12px', borderRadius: '3px', background: 'rgba(255,255,255,.05)', border: '1px solid var(--border)', color: 'var(--muted)' }}>2020 – 2023</span>
          </div>
        </div>
      </div>
      <div style={{ marginTop: '36px' }}>
        <div className="section-label" style={{ marginBottom: '20px' }}>Certifications</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} className="reveal">
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            padding: '16px 20px',
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            transition: 'all .3s'
          }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent)', boxShadow: '0 0 8px var(--accent)', flexShrink: 0 }}></div>
            <div style={{ fontSize: '.82rem', color: 'var(--text)', flex: 1 }}>DSA with Java — Apna College</div>
            <div style={{ fontSize: '.7rem', color: 'var(--muted)' }}>2025</div>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            padding: '16px 20px',
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            transition: 'all .3s'
          }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent2)', boxShadow: '0 0 8px var(--accent2)', flexShrink: 0 }}></div>
            <div style={{ fontSize: '.82rem', color: 'var(--text)', flex: 1 }}>Java Bootcamp — LetsUpgrade</div>
            <div style={{ fontSize: '.7rem', color: 'var(--muted)' }}>2024</div>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            padding: '16px 20px',
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            transition: 'all .3s'
          }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent3)', boxShadow: '0 0 8px var(--accent3)', flexShrink: 0 }}></div>
            <div style={{ fontSize: '.82rem', color: 'var(--text)', flex: 1 }}>Full Stack Development — V V Technologies</div>
            <div style={{ fontSize: '.7rem', color: 'var(--muted)' }}>2023</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;