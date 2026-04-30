import { useState } from 'react';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import './App.css';

function App() {
  const [currentScreen, setCurrentScreen] = useState('start');

  const handleStart = () => {
    setCurrentScreen('game');
  };

  return (
    <>
      {currentScreen === 'start' && <StartScreen onStart={handleStart} />}
      {currentScreen === 'game' && <GameScreen onGoHome={() => setCurrentScreen('start')} />}
    </>
  );
}

export default App;
