import React from 'react';

const Skills = () => {
  const skillGroups = [
    { icon: '⚡', title: 'Languages', skills: ['Java', 'JavaScript', 'SQL', 'Python'] },
    { icon: '🎨', title: 'Frontend', skills: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS'] },
    { icon: '🔧', title: 'Backend', skills: ['Spring Boot', 'Node.js', 'Express.js', 'REST APIs', 'JSP/Servlets', 'Hibernate'] },
    { icon: '🗄️', title: 'Databases', skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'H2'] },
    { icon: '🚀', title: 'DevOps & Tools', skills: ['Docker', 'Git / GitHub', 'Postman', 'Vercel', 'Render', 'Linux'] },
    { icon: '🤖', title: 'AI & ML', skills: ['Google Gemini AI', 'OpenAI', 'TensorFlow', 'Keras', 'NLP', 'Leaflet.js'] },
    { icon: '🧠', title: 'Concepts', skills: ['OOP', 'DSA', 'Microservices', 'CI/CD', 'Agile/Scrum', 'REST API Design', 'RBAC', 'Socket.IO'] }
  ];

  return (
    <section id="skills">
      <div className="section-label">Technical Arsenal</div>
      <h2 className="section-title reveal">Skills</h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px'
      }}>
        {skillGroups.map((group, idx) => (
          <div key={idx} className="skill-group reveal" style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: '10px',
            padding: '28px',
            transition: 'border-color .3s'
          }}>
            <div style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: '.8rem',
              fontWeight: 700,
              letterSpacing: '.15em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <span style={{
                width: '28px',
                height: '28px',
                background: 'rgba(0,212,255,.1)',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '.9rem'
              }}>{group.icon}</span>
              {group.title}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {group.skills.map((skill, sIdx) => (
                <span key={sIdx} style={{
                  fontSize: '.72rem',
                  padding: '6px 14px',
                  background: 'rgba(255,255,255,.04)',
                  border: '1px solid var(--border)',
                  borderRadius: '4px',
                  color: 'var(--muted)',
                  transition: 'all .2s'
                }}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;