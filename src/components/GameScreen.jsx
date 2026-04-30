import React, { useState, useEffect } from 'react';
import circleBg from '../assets/start-image_2.png';
import squareBg from '../assets/start-image_3.png';
import triangleBg from '../assets/start-image_4.png';
import rectangleBg from '../assets/start-image_5.png';

const SHAPES_DATA = [
  {
    id: 'circle',
    name: 'Círculo',
    hint: 'Busca la figura redonda como una rueda',
    bgImage: circleBg,
    render: (color, isMold) => (
      <svg width="120" height="120" viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
        <circle cx="50" cy="50" r="45" fill={isMold ? '#e2e8f0' : color} stroke={isMold ? '#94a3b8' : color} strokeWidth={isMold ? '4' : '0'} strokeDasharray={isMold ? '8,4' : 'none'} />
      </svg>
    )
  },
  {
    id: 'square',
    name: 'Cuadrado',
    hint: 'Busca la figura que tiene cuatro lados iguales',
    bgImage: squareBg,
    render: (color, isMold) => (
      <svg width="120" height="120" viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
        <rect x="10" y="10" width="80" height="80" rx="8" fill={isMold ? '#e2e8f0' : color} stroke={isMold ? '#94a3b8' : color} strokeWidth={isMold ? '4' : '0'} strokeDasharray={isMold ? '8,4' : 'none'} />
      </svg>
    )
  },
  {
    id: 'triangle',
    name: 'Triángulo',
    hint: 'Busca la figura que tiene tres lados',
    bgImage: triangleBg,
    render: (color, isMold) => (
      <svg width="120" height="120" viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
        <polygon points="50,10 90,90 10,90" fill={isMold ? '#e2e8f0' : color} stroke={isMold ? '#94a3b8' : color} strokeWidth={isMold ? '4' : '5'} strokeDasharray={isMold ? '8,4' : 'none'} strokeLinejoin="round" />
      </svg>
    )
  },
  {
    id: 'rectangle',
    name: 'Rectángulo',
    hint: 'Busca la figura con lados largos y cortos',
    bgImage: rectangleBg,
    render: (color, isMold) => (
      <svg width="120" height="120" viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
        <rect x="5" y="25" width="90" height="50" rx="8" fill={isMold ? '#e2e8f0' : color} stroke={isMold ? '#94a3b8' : color} strokeWidth={isMold ? '4' : '0'} strokeDasharray={isMold ? '8,4' : 'none'} />
      </svg>
    )
  }
];

const COLORS = {
  circle: '#ff9f43',
  square: '#54a0ff',
  triangle: '#10ac84',
  rectangle: '#ee5253'
};

const getOptions = (correctId) => {
  const incorrects = SHAPES_DATA.filter(s => s.id !== correctId);
  const shuffledIncorrects = [...incorrects].sort(() => 0.5 - Math.random());
  const selectedIncorrects = shuffledIncorrects.slice(0, 2);
  const options = [SHAPES_DATA.find(s => s.id === correctId), ...selectedIncorrects];
  return options.sort(() => 0.5 - Math.random());
};

function GameScreen({ onGoHome }) {
  console.log('GameScreen rendering, currentShape bgImage:', SHAPES_DATA[0].bgImage);
  const [currentLevel, setCurrentLevel] = useState(0);
  const [options, setOptions] = useState([]);
  const [message, setMessage] = useState('');
  const [isCorrect, setIsCorrect] = useState(null);
  const [isFinished, setIsFinished] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (currentLevel < SHAPES_DATA.length) {
      setOptions(getOptions(SHAPES_DATA[currentLevel].id));
      setMessage('');
      setIsCorrect(null);
      setIsTransitioning(false);
    } else {
      setIsFinished(true);
    }
  }, [currentLevel]);

  const currentShape = SHAPES_DATA[currentLevel];

  const playCorrectSound = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1);
      
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.05);
      gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5);
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch(e) {
      console.log('Audio not supported', e);
    }
  };

  const playHintAudio = () => {
    if ('speechSynthesis' in window && currentShape) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(currentShape.hint);
      utterance.lang = 'es-ES';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleShapeClick = (shapeId) => {
    if (isTransitioning) return;

    if (shapeId === currentShape.id) {
      setMessage('¡Muy bien!');
      setIsCorrect(true);
      setIsTransitioning(true);
      playCorrectSound();
      
      setTimeout(() => {
        setCurrentLevel(prev => prev + 1);
      }, 1000);
    } else {
      setMessage('Intenta otra vez');
      setIsCorrect(false);
    }
  };

  if (isFinished) {
    return (
      <div className="screen-container">
        <h1 className="title" style={{ fontSize: '4rem', marginBottom: '1rem' }}>¡Terminaste!</h1>
        <p className="instruction-text" style={{ marginBottom: '3rem' }}>¡Has encontrado todas las figuras!</p>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <button 
            className="start-button" 
            onClick={() => {
              setCurrentLevel(0);
              setIsFinished(false);
            }}
          >
            Volver a jugar
          </button>
          
          <button 
            className="start-button" 
            style={{ backgroundColor: '#ff6b6b' }}
            onClick={onGoHome}
          >
            Inicio
          </button>
        </div>
      </div>
    );
  }

  if (!currentShape || options.length === 0) return null;

  const hasBg = !!currentShape.bgImage;

  return (
    <div 
      className={hasBg ? "start-screen-bg" : "screen-container"}
      style={hasBg ? { backgroundImage: `url(${currentShape.bgImage})` } : {}}
    >
      <div className={hasBg ? "start-screen-overlay" : ""} style={hasBg ? { width: '100%', height: '100%' } : {}}>
        
        <h2 
          className="instruction-text" 
          style={hasBg ? { 
            color: 'white', 
            textShadow: '3px 3px 8px rgba(0,0,0,0.8), 0 0 15px rgba(0,0,0,0.6)',
            fontSize: '3.5rem',
            marginBottom: '2rem'
          } : {}}
        >
          Selecciona la figura correcta
        </h2>
        
        <button className="hint-button" onClick={playHintAudio} aria-label="Escuchar pista" style={hasBg ? { boxShadow: '0 5px 15px rgba(0,0,0,0.3)' } : {}}>
          🔊 Escuchar Pista
        </button>

        <div className="mold-container" style={hasBg ? { background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(5px)', boxShadow: '0 10px 20px rgba(0,0,0,0.2)' } : {}}>
          {currentShape.render(COLORS[currentShape.id], true)}
        </div>

        <div className="message-container">
          {message && (
            <p 
              className={`message ${isCorrect ? 'message-success' : 'message-error'}`}
              style={hasBg ? { textShadow: '2px 2px 4px rgba(0,0,0,0.5)' } : {}}
            >
              {message}
            </p>
          )}
        </div>

        <div className="options-container">
          {options.map((option) => (
            <button 
              key={option.id}
              className="shape-button" 
              onClick={() => handleShapeClick(option.id)} 
              aria-label={option.name}
              disabled={isTransitioning}
              style={{ 
                opacity: isTransitioning && option.id !== currentShape.id && isCorrect ? 0.3 : 1,
                background: hasBg ? 'rgba(255,255,255,0.85)' : 'none',
                backdropFilter: hasBg ? 'blur(4px)' : 'none',
                boxShadow: hasBg ? '0 8px 15px rgba(0,0,0,0.15)' : 'none'
              }}
            >
              {option.render(COLORS[option.id], false)}
            </button>
          ))}
        </div>
        
      </div>
    </div>
  );
}

export default GameScreen;
