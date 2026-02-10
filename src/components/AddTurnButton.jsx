import React from 'react';

const AddTurnButton = ({ onClick }) => {
    return (
        <button
            className="fab"
            onClick={onClick}
            aria-label="Agregar Turno"
        >
            +
        </button>
    );
};

export default AddTurnButton;
