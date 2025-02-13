import React from 'react';

const Cards: React.FC = () => {
  return (
    <div className="payment-cards-container">
      <h3 className="text-lg font-semibold mb-4">Tarjetas Aceptadas</h3>
      <div className="flex space-x-4 justify-center">
        {/* Add card type icons or logos here */}
        <div className="card-icon">Visa</div>
        <div className="card-icon">Mastercard</div>
        <div className="card-icon">American Express</div>
        {/* Add more card types as needed */}
      </div>
    </div>
  );
};

export default Cards;
