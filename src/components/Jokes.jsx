import React, { useState } from 'react';

const jokes = [
  "My New Year resolution is 1080p. \nWait... that's High Definition. 😂",
  "Friend: 'New Year par kya plan hai?'\nMe: 'Wahi jo pichle saal tha...'\nFriend: 'Kya?'\nMe: 'Bistar, Kambal aur Mobile!' 🤣",
  "Log New Year par gift mangte hai,\nMaine toh bas bhagwan se sadbuddhi maangi hai... \nApne liye nahi, TERE liye! 😜"
];

const Jokes = ({ onClose }) => {
  const [index, setIndex] = useState(0);

  const nextJoke = () => {
    setIndex((prev) => (prev + 1) % jokes.length);
  };

  return (
    <div className="card">
      <h3 style={{color: '#e0b0ff'}}>😂 Just for Laughs</h3>
      <p style={{fontSize: '1.2rem', padding: '20px', whiteSpace: 'pre-line'}}>
        {jokes[index]}
      </p>
      <button onClick={nextJoke} style={{padding:'10px 20px', borderRadius:'20px', border:'none', background:'#e0b0ff', color:'white', cursor:'pointer', marginRight:'10px'}}>
        Next Joke 😂
      </button>
      <button onClick={onClose} style={{padding:'10px', borderRadius:'20px', border:'none', cursor:'pointer'}}>Close</button>
    </div>
  );
};

export default Jokes;