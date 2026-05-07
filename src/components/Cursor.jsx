import React, { useEffect, useRef } from 'react';
import useMousePosition from '../hooks/useMousePosition';

const Cursor = () => {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const mousePos = useMousePosition();

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    
    if (!cursor || !ring) return;

    cursor.style.transform = `translate(${mousePos.x - 6}px, ${mousePos.y - 6}px)`;
    
    let rx = mousePos.x;
    let ry = mousePos.y;
    
    const animate = () => {
      rx += (mousePos.x - rx) * 0.12;
      ry += (mousePos.y - ry) * 0.12;
      ring.style.transform = `translate(${rx - 20}px, ${ry - 20}px)`;
      requestAnimationFrame(animate);
    };
    
    animate();
  }, [mousePos]);

  useEffect(() => {
    const handleMouseEnter = () => {
      if (ringRef.current) {
        ringRef.current.style.width = '60px';
        ringRef.current.style.height = '60px';
      }
    };
    
    const handleMouseLeave = () => {
      if (ringRef.current) {
        ringRef.current.style.width = '40px';
        ringRef.current.style.height = '40px';
      }
    };
    
    const interactiveElements = document.querySelectorAll('a, button');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });
    
    return () => {
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        style={{
          width: '12px',
          height: '12px',
          background: 'var(--accent)',
          borderRadius: '50%',
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'screen'
        }}
      />
      <div
        ref={ringRef}
        style={{
          width: '40px',
          height: '40px',
          border: '1px solid rgba(0,212,255,0.4)',
          borderRadius: '50%',
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9998,
          transition: 'width .3s, height .3s'
        }}
      />
    </>
  );
};

export default Cursor;