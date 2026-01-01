import React, { useEffect, useState } from 'react';

const Surprise = ({ onClose }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 500);
  }, []);

  return (
    <div className="card" style={{textAlign: 'center'}}>
      <h2 style={{color: '#ff5c8d'}}>🎁 Surprise!</h2>
      
      {visible ? (
        <div className="surprise-content">
          <div style={{fontSize: '3rem', margin: '20px 0'}}>🎉 🧁 🐱 🎁</div>
          <p style={{fontSize: '1.2rem', color: '#555'}}>
            You are the glitter in my boring life. <br/>
            Thank you for being the amazing person you are. <br/>
            <strong>Best Friends Forever! 👯‍♀️</strong>
          </p>
          <div style={{fontSize: '4rem', animation: 'pulse-glow 1s infinite'}}>💖</div>
        </div>
      ) : (
        <p>Unwrapping your gift...</p>
      )}

      <button onClick={onClose} style={{marginTop:'20px', padding:'10px', border:'none', borderRadius:'10px', cursor:'pointer'}}>
        Love it! xoxo
      </button>
    </div>
  );
};

export default Surprise;