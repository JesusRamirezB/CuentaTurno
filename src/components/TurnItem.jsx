import React from 'react';

const TurnItem = ({ turn, now, onClick }) => {
  const timeLeft = Math.max(0, turn.endTime - now);
  const totalDuration = turn.duration; // in ms
  const percentage = Math.min(100, Math.max(0, (timeLeft / totalDuration) * 100));
  
  const isFinished = timeLeft <= 0;
  const isWarning = timeLeft > 0 && timeLeft < 60000; // Less than 1 minute

  // SVG Configuration
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  let color = 'var(--color-primary)';
  if (isFinished) color = 'var(--color-danger)';
  else if (isWarning) color = 'var(--color-warning)';
  else color = 'var(--color-success)';

  const formatTime = (ms) => {
    if (ms <= 0) return "00:00";
    const totalSeconds = Math.ceil(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div 
      className={`turn-item ${isFinished ? 'blinking' : ''}`} 
      onClick={() => onClick(turn)}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1rem',
        backgroundColor: 'white',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-sm)',
        cursor: 'pointer',
        border: '2px solid transparent',
        borderColor: isFinished ? 'var(--color-danger)' : 'transparent',
        animation: isFinished ? 'pulse 1s infinite' : 'none'
      }}
    >
      <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
        #{turn.id}
      </div>

      <div style={{ position: 'relative', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="80" height="80" style={{ transform: 'rotate(-90deg)' }}>
          <circle
            stroke="#e6e6e6"
            strokeWidth="8"
            fill="transparent"
            r={radius}
            cx="40"
            cy="40"
          />
          <circle
            stroke={color}
            strokeWidth="8"
            strokeDasharray={`${circumference} ${circumference}`}
            style={{ strokeDashoffset, transition: 'stroke-dashoffset 1s linear, stroke 0.3s' }}
            strokeLinecap="round"
            fill="transparent"
            r={radius}
            cx="40"
            cy="40"
          />
        </svg>
        <div style={{ position: 'absolute', fontSize: '1rem', fontWeight: '600' }}>
          {formatTime(timeLeft)}
        </div>
      </div>
      
      <style>{`
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(220, 53, 69, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(220, 53, 69, 0); }
          100% { box-shadow: 0 0 0 0 rgba(220, 53, 69, 0); }
        }
        .blinking {
          background-color: #ffe6e6; /* Light red background */
        }
      `}</style>
    </div>
  );
};

export default TurnItem;
