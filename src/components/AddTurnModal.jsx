import React, { useState } from 'react';

const AddTurnModal = ({ isOpen, onClose, onConfirm }) => {
    const [description, setDescription] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onConfirm(description);
        setDescription(''); // Reset for next time
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <h2 style={{ marginBottom: '1rem' }}>Nuevo Turno</h2>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Nombre o Descripción (Opcional)"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '1rem',
                            fontSize: '1.2rem',
                            marginBottom: '1.5rem',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid #ccc'
                        }}
                        autoFocus
                    />

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="btn-close"
                            onClick={onClose}
                            style={{ marginTop: 0 }}
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="btn-add-time" // Reusing green button style
                            style={{ width: '100%', fontWeight: 'bold' }}
                        >
                            Iniciar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddTurnModal;
