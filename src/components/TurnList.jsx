import React from 'react';
import TurnItem from './TurnItem';

const TurnList = ({ turns, now, onTurnClick }) => {
    if (!turns || turns.length === 0) {
        return (
            <div style={{ textAlign: 'center', marginTop: '2rem', color: '#666' }}>
                No hay turnos activos.
            </div>
        );
    }

    return (
        <div className="turn-list">
            {turns.map(turn => (
                <TurnItem
                    key={turn.id}
                    turn={turn}
                    now={now}
                    onClick={onTurnClick}
                />
            ))}
        </div>
    );
};

export default TurnList;
