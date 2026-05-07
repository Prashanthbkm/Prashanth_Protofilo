import React, { useState } from 'react';

const Projects = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const projects = [
    {
      num: '01',
      name: 'Data Analytics Dashboard',
      desc: 'Production-grade MVC analytics platform processing 6.2M+ transaction records with real-time filtering, KPI metrics, interactive charts, and an AI-powered conversational chatbot.',
      highlight: '⚡ 95% load-time reduction via SQL optimisation',
      highlightColor: '#00d4ff',
      tags: ['Spring Boot', 'React', 'PostgreSQL', 'Gemini AI', 'Docker'],
      tagColors: ['', '', 'green', 'purple', ''],
      github: 'https://github.com/Prashanthbkm/data-analytics-backend',
      live: 'https://data-analytics-frontend-nu.vercel.app/',
      image: 'https://images.unsplash.com/photo-1551288049-bbda38a5f452?q=80&w=1000&auto=format&fit=crop' 
    },
    {
      num: '02',
      name: 'TravelMate',
      desc: 'Full-stack travel platform with drag-and-drop itinerary builder, Leaflet.js route visualisation, real-time weather via OpenWeatherMap, JWT auth, and an OpenAI recommendation chatbot.',
      highlight: '🗺 Java Spring Boot + React full-stack',
      highlightColor: '#7b5cff',
      tags: ['React', 'Spring Boot', 'MySQL', 'OpenAI', 'Leaflet.js', 'JWT'],
      tagColors: ['', '', 'green', 'purple', '', ''],
      github: 'https://github.com/Prashanthbkm/travel_mate',
      live: 'https://travel-mate-blue-sigma.vercel.app/',
      image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1000&auto=format&fit=crop'
    },
    {
      num: '03',
      name: 'TaskFlow',
      desc: 'Full-stack task management app with JWT authentication, RESTful CRUD APIs, dashboard analytics, and modular React component architecture. Global state via Context API.',
      highlight: '🚀 Deployed on Vercel & Render (CI/CD)',
      highlightColor: '#00ffb2',
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
      tagColors: ['', '', 'purple', 'green', ''],
      github: 'https://github.com/Prashanthbkm/TaskFlow',
      live: 'https://task-flow-orcin-alpha.vercel.app/',
      image: 'https://images.unsplash.com/photo-1614332287897-cdc485fa562d?q=80&w=1000&auto=format&fit=crop'
    },
    {
      num: '04',
      name: 'Career Path Platform',
      desc: 'Career guidance platform where users explore job roles, skill requirements, and learning resources with personalised recommendations.',
      highlight: '📈 Personalised career recommendations',
      highlightColor: '#34d399',
      tags: ['React', 'Node.js', 'MongoDB', 'Express'],
      tagColors: ['', '', 'green', ''],
      github: 'https://github.com/Prashanthbkm/Career_Path',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1000&auto=format&fit=crop'
    },
    {
      num: '05',
      name: 'WeatherSphere',
      desc: 'Modern weather app with real-time forecasts, city search, and dynamic UI that adapts to current weather conditions. Deployed live on Netlify.',
      highlight: '⚡ Live demo deployed on Netlify',
      highlightColor: '#60a5fa',
      tags: ['React', 'JavaScript', 'Weather API', 'CSS3'],
      tagColors: ['', '', 'purple', ''],
      github: 'https://github.com/Prashanthbkm/WeatherSphere.jsx',
      live: 'https://weather-sphere-app.netlify.app/',
      image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=1000&auto=format&fit=crop'
    },
    {
      num: '06',
      name: 'Sarcasm Detection AI',
      desc: 'NLP model that detects sarcasm in text using TensorFlow and a custom-trained deep learning pipeline built with Keras.',
      highlight: '🧠 85% accuracy on test dataset',
      highlightColor: '#f87171',
      tags: ['Python', 'TensorFlow', 'NLP', 'Keras'],
      tagColors: ['red', 'red', 'red', 'red'],
      github: 'https://github.com/Prashanthbkm/SarcasmDetection',
      image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop'
    },
    {
      num: '07',
      name: 'College Management System',
      desc: 'Role-based management system for students, faculty, and admins — with grading, authentication, and MySQL integration using Java/Hibernate.',
      highlight: '🔐 Multi-role authentication system',
      highlightColor: '#00d4ff',
      tags: ['Java', 'MySQL', 'JSP/Servlets', 'Hibernate'],
      tagColors: ['', 'green', '', 'purple'],
      github: 'https://github.com/Prashanthbkm/College-Management-System',
      image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1000&auto=format&fit=crop'
    }
  ];

  return (
    <section id="projects" style={{ padding: '120px 60px', backgroundColor: '#040608' }}>
      <div className="section-label" style={{ 
        fontSize: '.65rem',
        letterSpacing: '.3em',
        textTransform: 'uppercase',
        color: '#00d4ff',
        marginBottom: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <span style={{ display: 'inline-block', width: '32px', height: '1px', background: '#00d4ff' }}></span>
        WHAT I'VE BUILT
      </div>
      <h2 className="section-title" style={{ 
        fontFamily: 'Syne, sans-serif', 
        fontSize: 'clamp(2rem, 5vw, 3.5rem)', 
        fontWeight: 800, 
        letterSpacing: '-.02em',
        lineHeight: '1.05',
        marginBottom: '60px', 
        color: '#e8f4ff' 
      }}>Projects</h2>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
        gap: '24px'
      }}>
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="reveal"
            style={{
              background: 'rgba(13, 18, 25, 0.85)',
              border: `1px solid ${hoveredCard === idx ? 'rgba(0,212,255,.35)' : 'rgba(100,200,255,0.1)'}`,
              borderRadius: '12px',
              overflow: 'hidden',
              position: 'relative',
              transition: 'all .4s cubic-bezier(.23,1,.32,1)',
              transform: hoveredCard === idx ? 'translateY(-8px)' : 'none',
              boxShadow: hoveredCard === idx ? '0 30px 80px rgba(0,0,0,.5), 0 0 40px rgba(0,212,255,0.18)' : 'none'
            }}
            onMouseEnter={() => setHoveredCard(idx)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Thumbnail */}
            <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
              <img 
                src={project.image} 
                alt={project.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform .4s ease',
                  transform: hoveredCard === idx ? 'scale(1.05)' : 'scale(1)'
                }}
              />
              <span style={{
                position: 'absolute', 
                top: '12px', 
                right: '14px',
                fontFamily: 'Syne, sans-serif', 
                fontSize: '.68rem', 
                fontWeight: 700,
                padding: '4px 10px', 
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #00d4ff, #7b5cff)',
                color: '#000',
                zIndex: 2
              }}>{project.num}</span>
            </div>
            
            {/* Content */}
            <div style={{ padding: '24px' }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.2rem', fontWeight: 700, marginBottom: '10px', color: '#e8f4ff' }}>{project.name}</div>
              <p style={{ fontSize: '.85rem', lineHeight: '1.7', color: '#6b8aaa', marginBottom: '14px' }}>{project.desc}</p>
              
              <div style={{
                padding: '8px 12px', 
                borderRadius: '8px', 
                fontSize: '.72rem',
                display: 'flex', 
                alignItems: 'center', 
                gap: '6px', 
                marginBottom: '14px',
                background: `rgba(0,212,255,0.05)`, 
                color: project.highlightColor
              }}>
                {project.highlight}
              </div>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx} style={{
                    fontSize: '.65rem', 
                    padding: '4px 10px', 
                    borderRadius: '4px',
                    background: project.tagColors[tIdx] === 'green' ? 'rgba(0,255,178,.08)' : 
                               project.tagColors[tIdx] === 'purple' ? 'rgba(123,92,255,.08)' : 
                               project.tagColors[tIdx] === 'red' ? 'rgba(248,113,113,.08)' : 'rgba(0,212,255,.08)',
                    border: `1px solid ${
                      project.tagColors[tIdx] === 'green' ? 'rgba(0,255,178,.2)' : 
                      project.tagColors[tIdx] === 'purple' ? 'rgba(123,92,255,.2)' : 
                      project.tagColors[tIdx] === 'red' ? 'rgba(248,113,113,.2)' : 'rgba(0,212,255,.18)'
                    }`,
                    color: project.tagColors[tIdx] === 'green' ? '#00ffb2' : 
                           project.tagColors[tIdx] === 'purple' ? '#7b5cff' : 
                           project.tagColors[tIdx] === 'red' ? '#f87171' : '#00d4ff'
                  }}>{tag}</span>
                ))}
              </div>

              {/* Links */}
              <div style={{ display: 'flex', gap: '10px' }}>
                <a href={project.github} target="_blank" rel="noreferrer" style={{
                  flex: 1, 
                  textAlign: 'center', 
                  padding: '10px', 
                  borderRadius: '6px',
                  fontSize: '.75rem', 
                  textDecoration: 'none', 
                  background: 'rgba(255,255,255,0.04)',
                  color: '#6b8aaa', 
                  border: '1px solid rgba(100,200,255,0.1)',
                  transition: 'all .3s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = '#00d4ff';
                  e.target.style.color = '#00d4ff';
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = 'rgba(100,200,255,0.1)';
                  e.target.style.color = '#6b8aaa';
                }}>
                  ⌨ Code
                </a>
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" style={{
                    flex: 1, 
                    textAlign: 'center', 
                    padding: '10px', 
                    borderRadius: '6px',
                    fontSize: '.75rem', 
                    textDecoration: 'none', 
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #00d4ff, #7b5cff)', 
                    color: '#000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    transition: 'opacity .3s'
                  }}
                  onMouseEnter={(e) => e.target.style.opacity = '0.9'}
                  onMouseLeave={(e) => e.target.style.opacity = '1'}>
                    🔗 Live
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '48px' }}>
        <a href="https://github.com/Prashanthbkm" target="_blank" rel="noreferrer" className="btn-primary" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          background: 'linear-gradient(135deg, #00d4ff, #7b5cff)',
          color: '#000',
          fontFamily: 'Syne, sans-serif',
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
          ⌨ View All Repositories on GitHub
        </a>
      </div>
    </section>
  );
};

export default Projects;