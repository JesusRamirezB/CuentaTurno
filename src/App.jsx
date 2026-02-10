import { useState, useEffect } from 'react'
import TurnList from './components/TurnList'
import TurnModal from './components/TurnModal'
import AddTurnModal from './components/AddTurnModal'
import AddTurnButton from './components/AddTurnButton'
import './App.css'

const DEFAULT_DURATION = 15 * 60 * 1000; // 15 minutes in ms

function App() {
  const [turns, setTurns] = useState(() => {
    const saved = localStorage.getItem('activeTurns');
    return saved ? JSON.parse(saved) : [];
  });

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('turnHistory');
    return saved ? JSON.parse(saved) : [];
  });

  const [now, setNow] = useState(Date.now());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedTurn, setSelectedTurn] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    localStorage.setItem('activeTurns', JSON.stringify(turns));
  }, [turns]);

  useEffect(() => {
    localStorage.setItem('turnHistory', JSON.stringify(history));
  }, [history]);

  const handleAddTurn = (description) => {
    const newTurnId = turns.length > 0 ? Math.max(...turns.map(t => t.id)) + 1 : 1;
    const startTime = Date.now();
    const newTurn = {
      id: newTurnId,
      description: description,
      startTime: startTime,
      endTime: startTime + DEFAULT_DURATION,
      duration: DEFAULT_DURATION
    };
    setTurns([...turns, newTurn]);
  };

  const handleTurnClick = (turn) => {
    setSelectedTurn(turn);
    setIsModalOpen(true);
  };

  const handleAddTime = (turnId, extraTime) => {
    setTurns(turns.map(t => {
      if (t.id === turnId) {
        return {
          ...t,
          endTime: t.endTime + extraTime,
          duration: t.duration + extraTime
        };
      }
      return t;
    }));
    if (selectedTurn && selectedTurn.id === turnId) {
      setSelectedTurn(prev => ({
        ...prev,
        endTime: prev.endTime + extraTime,
        duration: prev.duration + extraTime
      }));
    }
  };

  const handleFinishTurn = (turnId) => {
    const turnToFinish = turns.find(t => t.id === turnId);
    if (turnToFinish) {
      setHistory([...history, { ...turnToFinish, finishedAt: Date.now() }]);
      setTurns(turns.filter(t => t.id !== turnId));
      setIsModalOpen(false);
      setSelectedTurn(null);
    }
  };

  return (
    <div className="app-container">
      <h1>Control de Turnos</h1>

      <TurnList
        turns={turns}
        now={now}
        onTurnClick={handleTurnClick}
      />

      <AddTurnButton onClick={() => setIsAddModalOpen(true)} />

      <AddTurnModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onConfirm={handleAddTurn}
      />

      <TurnModal
        turn={selectedTurn}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddTime={handleAddTime}
        onFinish={handleFinishTurn}
      />
    </div>
  )
}

export default App
