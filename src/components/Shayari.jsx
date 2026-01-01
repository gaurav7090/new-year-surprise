import React, { useState, useEffect } from 'react';

const shayaris = [
  "Naya saal aaye banke ujala,\nKhul jaye aapki kismat ka tala,\nHamesha aap par rahe meherban upar wala,\nYahi dua karta hai aapka ye chahne wala! 💖",
  "Is saal aapke ghar khushiyo ki ho dhamaal,\nDaulat ki na ho kami aap ho jaye malamaal,\nHaste muskurate raho aisa ho sabka haal,\nTahe dil se mubarak ho aapko naya saal! 🎉",
  "Gul ne gulshan se gulfam bheja hai,\nSitaro ne aasma se salaam bheja hai,\nMubarak ho aapko naya saal,\nHumne advanace me ye paigaam bheja hai! 🌹"
];

const Shayari = ({ onClose }) => {
  const [index, setIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");

  // Typing Effect
  useEffect(() => {
    setDisplayedText("");
    let i = 0;
    const currentText = shayaris[index];
    const timer = setInterval(() => {
      if (i < currentText.length) {
        setDisplayedText((prev) => prev + currentText.charAt(i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    return () => clearInterval(timer);
  }, [index]);

  const nextShayari = () => {
    setIndex((prev) => (prev + 1) % shayaris.length);
  };

  return (
    <div className="card">
      <h3 style={{color: '#ff5c8d'}}>💌 New Year Shayari</h3>
      <p style={{whiteSpace: 'pre-line', fontSize: '1.1rem', minHeight: '100px'}}>
        {displayedText}
      </p>
      <div style={{display: 'flex', gap: '10px', justifyContent: 'center'}}>
        <button onClick={nextShayari} style={{padding:'10px', borderRadius:'10px', border:'none', background:'#ffb7c5', cursor:'pointer'}}>Next ▶</button>
        <button onClick={onClose} style={{padding:'10px', borderRadius:'10px', border:'none', background:'#ccc', cursor:'pointer'}}>Close</button>
      </div>
    </div>
  );
};

export default Shayari;