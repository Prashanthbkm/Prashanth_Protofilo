import React from 'react';

const Experience = () => {
  return (
    <section id="experience">
      <div className="section-label">Work History</div>
      <h2 className="section-title reveal">Experience</h2>
      <div className="exp-card reveal" style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '44px 48px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color .3s, transform .3s'
      }}>
        <div style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: '3px',
          background: 'linear-gradient(180deg, var(--accent), var(--accent2))'
        }}></div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '24px',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.3rem', fontWeight: 700, color: 'var(--text)', marginBottom: '4px' }}>Full-Stack Developer Intern</div>
            <div style={{ fontSize: '.8rem', color: 'var(--accent)', letterSpacing: '.08em' }}>Amossis Consultancy Services Pvt Ltd · Bangalore</div>
          </div>
          <div style={{
            fontSize: '.7rem',
            color: 'var(--muted)',
            background: 'rgba(255,255,255,.05)',
            padding: '6px 14px',
            borderRadius: '20px',
            border: '1px solid var(--border)',
            whiteSpace: 'nowrap'
          }}>Feb 2026 – May 2026</div>
        </div>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <li style={{ fontSize: '.83rem', lineHeight: '1.8', color: 'var(--muted)', paddingLeft: '20px', position: 'relative' }}>
            <span style={{ position: 'absolute', left: 0, color: 'var(--accent)', fontSize: '.7rem', top: '3px' }}>▸</span>
            Independently built and deployed a full-stack analytics dashboard (<strong style={{ color: 'var(--accent3)' }}>Spring Boot + React + PostgreSQL</strong>) processing <strong style={{ color: 'var(--accent3)' }}>6.2M+ records</strong> with real-time filtering and KPI visualisation.
          </li>
          <li style={{ fontSize: '.83rem', lineHeight: '1.8', color: 'var(--muted)', paddingLeft: '20px', position: 'relative' }}>
            <span style={{ position: 'absolute', left: 0, color: 'var(--accent)', fontSize: '.7rem', top: '3px' }}>▸</span>
            Optimized performance using <strong style={{ color: 'var(--accent3)' }}>server-side pagination</strong> (25–1000 records/page) and native SQL queries, mitigating a 60s data-loading bottleneck — achieving a <strong style={{ color: 'var(--accent3)' }}>95% reduction</strong> in initial response time.
          </li>
          <li style={{ fontSize: '.83rem', lineHeight: '1.8', color: 'var(--muted)', paddingLeft: '20px', position: 'relative' }}>
            <span style={{ position: 'absolute', left: 0, color: 'var(--accent)', fontSize: '.7rem', top: '3px' }}>▸</span>
            Integrated <strong style={{ color: 'var(--accent3)' }}>Google Gemini AI</strong> for natural-language KPI querying, enabling non-technical users to extract insights conversationally.
          </li>
          <li style={{ fontSize: '.83rem', lineHeight: '1.8', color: 'var(--muted)', paddingLeft: '20px', position: 'relative' }}>
            <span style={{ position: 'absolute', left: 0, color: 'var(--accent)', fontSize: '.7rem', top: '3px' }}>▸</span>
            Contributed a production feature to an ongoing client project; participated in <strong style={{ color: 'var(--accent3)' }}>agile sprints</strong>, code reviews, and Postman-based API testing.
          </li>
          <li style={{ fontSize: '.83rem', lineHeight: '1.8', color: 'var(--muted)', paddingLeft: '20px', position: 'relative' }}>
            <span style={{ position: 'absolute', left: 0, color: 'var(--accent)', fontSize: '.7rem', top: '3px' }}>▸</span>
            Managed end-to-end deployment pipeline using <strong style={{ color: 'var(--accent3)' }}>Docker, Render, and Vercel</strong>; delivered Java Collections Framework training to a junior trainee.
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Experience;