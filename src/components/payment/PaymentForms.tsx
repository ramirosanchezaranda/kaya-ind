// src/components/payment/PaymentForms.tsx
import React, { useState } from 'react';
import { useRouter } from 'next/router';

const PaymentForms = () => {
  const router = useRouter();
  const { method } = router.query;

  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Implement payment processing logic here
    console.log('Payment method:', method);
    console.log('Form Data:', formData);
    // Add validation, API calls, etc.
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="cardNumber" className="block mb-2">Número de Tarjeta</label>
        <input
          type="text"
          id="cardNumber"
          name="cardNumber"
          value={formData.cardNumber}
          onChange={handleInputChange}
          placeholder="1234 5678 9012 3456"
          className="w-full p-2 brutalist-border bg-kaya-dark"
          required
        />
      </div>
      <div>
        <label htmlFor="cardName" className="block mb-2">Nombre en la Tarjeta</label>
        <input
          type="text"
          id="cardName"
          name="cardName"
          value={formData.cardName}
          onChange={handleInputChange}
          placeholder="NOMBRE APELLIDO"
          className="w-full p-2 brutalist-border bg-kaya-dark"
          required
        />
      </div>
      <div className="flex space-x-4">
        <div className="flex-1">
          <label htmlFor="expiryDate" className="block mb-2">Fecha de Expiración</label>
          <input
            type="text"
            id="expiryDate"
            name="expiryDate"
            value={formData.expiryDate}
            onChange={handleInputChange}
            placeholder="MM/AA"
            className="w-full p-2 brutalist-border bg-kaya-dark"
            required
          />
        </div>
        <div className="flex-1">
          <label htmlFor="cvv" className="block mb-2">CVV</label>
          <input
            type="text"
            id="cvv"
            name="cvv"
            value={formData.cvv}
            onChange={handleInputChange}
            placeholder="123"
            className="w-full p-2 brutalist-border bg-kaya-dark"
            required
          />
        </div>
      </div>
      <button 
        type="submit" 
        className="w-full p-3 bg-kaya-accent text-kaya-dark brutalist-border hover:opacity-90"
      >
        Procesar Pago
      </button>
    </form>
  );
};

export default PaymentForms;