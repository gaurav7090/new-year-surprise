import React, { useState } from 'react';

const HangingHeart = ({ left, height, delay, message }) => {
  const [popped, setPopped] = useState(false);

  return (
    <div 
      className="hanging-container" 
      style={{ left: left }} // Sirf Left position yahan set hogi
    >
      {!popped ? (
        <div 
          className="pendulum" 
          onClick={() => setPopped(true)}
          style={{ animationDelay: delay }}
        >
          {/* Ribbon String */}
          <div className="string" style={{ height: height }}></div>
          
          {/* Heart Group: Taaki Bow aur Heart hamesha saath rahein */}
          <div className="heart-group">
            <div className="bow"></div>
            <div className="heart-shape">
              <div className="shine"></div>
            </div>
          </div>
        </div>
      ) : (
        <div className="message-box">
          {message} 🌹
        </div>
      )}
    </div>
  );
};

export default HangingHeart;