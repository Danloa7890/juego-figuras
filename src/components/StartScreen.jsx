import React from 'react';
import startImage from '../assets/start-image.png'; 

function StartScreen({ onStart }) {
  return (
    <div 
      className="start-screen-bg"
      style={{ backgroundImage: `url(${startImage})` }}
    >
      <div className="start-screen-overlay">
        <h1 className="title start-title">¡Aprendamos<br/>las formas!</h1>
        <button className="start-button start-button-highlight" onClick={onStart} aria-label="Comenzar el juego">
          Comenzar
        </button>
      </div>
    </div>
  );
}

export default StartScreen;
