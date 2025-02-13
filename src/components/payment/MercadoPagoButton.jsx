import React, { useState } from 'react';

const MercadoPagoButton = ({ 
  total, 
  items, 
  onPaymentSuccess, 
  title = 'Compra en Kaya Indumentaria', 
  price = 0, 
  quantity = 1 
}) => {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    try {
      setLoading(true);
      
      // Validación de precio
      const paymentTotal = total !== undefined ? total : (price * quantity);
      if (isNaN(paymentTotal) || paymentTotal <= 0) {
        throw new Error("El precio debe ser un número válido");
      }

      // Llamada a la API
      const response = await fetch('/api/mercadopago', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.substring(0, 255),
          price: Number(paymentTotal),
          quantity: Number(quantity),
          items: items || []
        })
      });

      // Manejar errores HTTP
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Error en el servidor");
      }

      const data = await response.json();
      
      // Redirigir al enlace de pago de Mercado Pago
      if (data.init_point) {
        window.location.href = data.init_point;
      }

      // Llamar a la función de éxito de pago si está definida
      if (onPaymentSuccess) {
        onPaymentSuccess();
      }
    } catch (error) {
      console.error('Error en el pago:', error);
      setLoading(false);
      // Aquí podrías manejar el error, mostrar un mensaje al usuario, etc.
    }
  };

  return (
    <button 
      onClick={handlePayment} 
      disabled={loading}
      className={`w-full p-2 bg-kaya-primary text-white rounded ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {loading ? 'Procesando...' : 'Pagar con Mercado Pago'}
    </button>
  );
};

export default MercadoPagoButton;