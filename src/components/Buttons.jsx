import React from 'react';

const Buttons = ({ onSelect }) => {
  
  const btnStyles = {
    heart: {
      background: 'linear-gradient(45deg, #ff5c8d, #ff9eb3)',
      borderRadius: '50px',
      border: 'none',
      padding: '15px 30px',
      color: 'white',
      fontSize: '1.2rem',
      cursor: 'pointer',
      transition: 'transform 0.2s',
      boxShadow: '0 5px 15px rgba(255, 92, 141, 0.4)'
    },
    glow: {
      // Isse change karke colorful bana diya hai 👇
      background: 'linear-gradient(to right, #fbc2eb, #a6c1ee)', 
      border: 'none',
      color: 'white',
      padding: '15px 30px',
      borderRadius: '50px', // Round shape for consistency
      fontSize: '1.2rem',
      cursor: 'pointer',
      boxShadow: '0 5px 15px rgba(166, 193, 238, 0.5)',
      animation: 'pulse-glow 2s infinite'
    },
    pulse: {
      background: '#e0b0ff',
      color: 'white',
      border: 'none',
      padding: '15px 30px',
      borderRadius: '30px',
      fontSize: '1.2rem',
      cursor: 'pointer',
      animation: 'bounceIn 1s infinite alternate'
    },
    simple: {
      background: 'linear-gradient(to right, #ff9966, #ff5e62)',
      color: 'white',
      border: 'none',
      padding: '15px 30px',
      borderRadius: '15px 0 15px 0',
      fontSize: '1.2rem',
      cursor: 'pointer'
    }
  };

  const handleHover = (e) => e.target.style.transform = 'scale(1.1)';
  const handleLeave = (e) => e.target.style.transform = 'scale(1)';

  return (
    <div className="button-grid">
      <button 
        style={btnStyles.heart} 
        onMouseEnter={handleHover} 
        onMouseLeave={handleLeave}
        onClick={() => onSelect('shayari')}
      >
        💌 Shayari
      </button>

      <button 
        style={btnStyles.glow}
        onMouseEnter={handleHover} 
        onMouseLeave={handleLeave}
        onClick={() => onSelect('jokes')}
      >
        😂 Funny Jokes
      </button>

      <button 
        style={btnStyles.pulse}
        onClick={() => onSelect('feelings')}
      >
        💖 Feelings
      </button>

      <button 
        style={btnStyles.simple}
        onMouseEnter={handleHover} 
        onMouseLeave={handleLeave}
        onClick={() => onSelect('surprise')}
      >
        🎁 Surprise
      </button>
      
      <button 
        style={{...btnStyles.heart, background: '#333'}}
        onMouseEnter={handleHover} 
        onMouseLeave={handleLeave}
        onClick={() => onSelect('fireworks')}
      >
        🎆 Fireworks
      </button>
    </div>
  );
};

export default Buttons;