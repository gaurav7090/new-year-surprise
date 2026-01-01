import React, { useState } from 'react';
import Home from './components/Home';
import Buttons from './components/Buttons';
import Shayari from './components/Shayari';
import Jokes from './components/Jokes';
import Surprise from './components/Surprise';
import Fireworks from './components/Fireworks';
import CursorTrail from './components/CursorTrail'; 
import HangingHeart from './components/HangingHeart'; 

// Background Hearts
const FloatingHearts = () => {
  const hearts = Array.from({ length: 20 });
  return (
    <div className="bg-hearts">
      {hearts.map((_, i) => (
        <div 
          key={i} 
          className="heart-bg"
          style={{
            left: `${Math.random() * 100}vw`,
            animationDuration: `${Math.random() * 5 + 10}s`,
            animationDelay: `${Math.random() * 5}s`,
            fontSize: `${Math.random() * 20 + 20}px`
          }}
        >
          {['❤️', '💖', '🌸', '✨', '🎀'][Math.floor(Math.random() * 5)]}
        </div>
      ))}
    </div>
  );
};

function App() {
  const [view, setView] = useState('home'); 

  // ❤️ 10 Hanging Hearts (More added to the Left side)
  const hangingHearts = [
    // --- New Hearts on the Left ---
    { id: 6, left: '2%', height: '110px', delay: '0.2s', message: "Hey there! 👋" },
    { id: 7, left: '12%', height: '160px', delay: '1.2s', message: "Smile! 😊" },
    { id: 8, left: '18%', height: '90px', delay: '0.8s', message: "You shine! ✨" },
    { id: 9, left: '25%', height: '140px', delay: '1.5s', message: "Cutie! 😘" },
    { id: 10, left: '8%', height: '190px', delay: '0.5s', message: "Hugs! 🤗" },
    
    // --- Original Spread ---
    { id: 1, left: '35%', height: '120px', delay: '0s', message: "Love You!" },
    { id: 2, left: '50%', height: '180px', delay: '1s', message: "Stay Happy!" },
    { id: 3, left: '65%', height: '140px', delay: '0.5s', message: "2026 is Yours!" },
    { id: 4, left: '80%', height: '160px', delay: '1.5s', message: "Dream Big!" },
    { id: 5, left: '92%', height: '100px', delay: '0.2s', message: "Forever! ❤️" }
  ];

  const showFeelings = () => {
    alert("✨ You are the kindest soul I know. \nMay this year bring you as much joy as you give to others! \nStay awesome! 💖");
  };

  const renderContent = () => {
    switch(view) {
      case 'shayari': return <Shayari onClose={() => setView('home')} />;
      case 'jokes': return <Jokes onClose={() => setView('home')} />;
      case 'surprise': return <Surprise onClose={() => setView('home')} />;
      case 'fireworks': return <Fireworks onClose={() => setView('home')} />;
      case 'feelings': 
        showFeelings(); 
        setView('home');
        return null;
      default: return null;
    }
  };

  return (
    <>
      <CursorTrail /> {/* Magic Cursor Trail */}
      
      {/* Rendering 10 Hearts */}
      {hangingHearts.map(heart => (
        <HangingHeart 
          key={heart.id}
          left={heart.left}
          height={heart.height}
          delay={heart.delay}
          message={heart.message}
        />
      ))}

      <FloatingHearts />
      
      {view === 'fireworks' ? (
        <Fireworks onClose={() => setView('home')} />
      ) : (
        <div className="container">
          <Home />
          
          {view === 'home' && (
            <Buttons onSelect={setView} />
          )}

          {renderContent()}

          <div className="footer">
            Made with ❤️ using React for someone special
          </div>
        </div>
      )}
    </>
  );
}

export default App;