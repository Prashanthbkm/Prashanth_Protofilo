import React, { useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import ParticleBackground from './components/ParticleBackground';
import Chatbot from './components/Chatbot';
import './App.css';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <Cursor />
      <ParticleBackground />
      <Navigation />
      <main>
        <Hero />
        <div className="divider"></div>
        <About />
        <div className="divider"></div>
        <Experience />
        <div className="divider"></div>
        <Projects />
        <div className="divider"></div>
        <Skills />
        <div className="divider"></div>
        <Education />
        <div className="divider"></div>
        <Contact />
      </main>
      <Footer />
      <Chatbot /> 
    </div>
  );
}

export default App;