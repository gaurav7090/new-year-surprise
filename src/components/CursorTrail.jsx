import React, { useState, useEffect } from 'react';

const CursorTrail = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const newParticle = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
        emoji: ['✨', '💖', '🌸', '🌟'][Math.floor(Math.random() * 4)]
      };

      setParticles((prev) => [...prev, newParticle]);

      // Remove particle after 1 second to prevent memory leaks
      setTimeout(() => {
        setParticles((prev) => prev.slice(1));
      }, 800);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {particles.map((p) => (
        <div 
          key={p.id} 
          className="trail-particle"
          style={{ left: p.x, top: p.y }}
        >
          {p.emoji}
        </div>
      ))}
    </>
  );
};

export default CursorTrail;