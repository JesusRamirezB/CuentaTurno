import React from 'react';

const TurnModal = ({ turn, isOpen, onClose, onAddTime, onFinish }) => {
    if (!isOpen || !turn) return null;

    // Calculate remaining time for display
    const now = Date.now();
    const timeLeft = Math.max(0, turn.endTime - now);
    const totalSeconds = Math.ceil(timeLeft / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    const formattedTime = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    const startTime = new Date(turn.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Turno #{turn.id}</h2>
                {turn.description && (
                    <div style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#555', fontStyle: 'italic' }}>
                        {turn.description}
                    </div>
                )}

                <div style={{ margin: '1.5rem 0', fontSize: '1.2rem' }}>
                    <p>Inicio: <strong>{startTime}</strong></p>
                    <p style={{ marginTop: '0.5rem' }}>Tiempo Restante:</p>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', color: timeLeft < 60000 ? 'var(--color-danger)' : 'var(--color-primary)' }}>
                        {formattedTime}
                    </div>
                </div>

                <div className="modal-actions" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <button
                            className="btn-add-time"
                            onClick={() => onAddTime(turn.id, 5 * 60 * 1000)}
                        >
                            +5 Min
                        </button>
                        <button
                            className="btn-add-time"
                            onClick={() => onAddTime(turn.id, 10 * 60 * 1000)}
                        >
                            +10 Min
                        </button>
                    </div>

                    <button
                        className="btn-finish"
                        onClick={() => onFinish(turn.id)}
                    >
                        Finalizar Turno
                    </button>
                </div>

                <button className="btn-close" onClick={onClose}>
                    Cerrar
                </button>
            </div>
        </div>
    );
};

export default TurnModal;
