import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

// Define interfaces for type safety
interface CartItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
}

interface MercadoPagoButtonProps {
  total?: number;
  items?: CartItem[];
  onPaymentSuccess?: () => void;
  title?: string;
  price?: number;
  quantity?: number;
}

const MercadoPagoButton: React.FC<MercadoPagoButtonProps> = ({ 
  total, 
  items, 
  onPaymentSuccess, 
  title = 'Compra en Kaya Indumentaria', 
  price = 0, 
  quantity = 1 
}) => {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    // Verificar si hay un estado de pago en la URL
    const status = router.query.status;
    const payment_id = router.query.payment_id;

    if (status === 'approved' && payment_id) {
      // Redirigir a la página de confirmación
      router.push('/galeria/pago/confirmacion');
    }
  }, [router.query]);

  const handlePayment = async () => {
    try {
      setLoading(true);
      
      // Validación de precio
      const paymentTotal = total !== undefined ? total : (price * quantity);
      if (isNaN(paymentTotal) || paymentTotal <= 0) {
        throw new Error("El precio debe ser un número válido");
      }

      // Preparar datos para la solicitud
      const requestBody = {
        total: Number(paymentTotal),
        items: items && items.length > 0 
          ? items.map(item => ({
              id: item.id || 'default-id',
              title: (item.title || 'Producto Kaya').substring(0, 255),
              price: Number(item.price || paymentTotal),
              quantity: Number(item.quantity || 1)
            }))
          : [{
              id: 'single-item',
              title: (title || 'Compra en Kaya Indumentaria').substring(0, 255),
              price: Number(paymentTotal),
              quantity: Number(quantity)
            }]
      };

      // Llamada a la API
      const response = await fetch('/api/mercadopago', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });

      // Manejar errores HTTP
      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || "Error en el servidor");
      }

      const data = await response.json();
      
      // Redirigir al enlace de pago de Mercado Pago
      if (data.init_point) {
        // Guardar información relevante en localStorage antes de redirigir
        localStorage.setItem('kaya_payment_pending', 'true');
        localStorage.setItem('kaya_payment_amount', paymentTotal.toString());
        
        window.location.href = data.init_point;
      }

      // Llamar a la función de éxito de pago si está definida
      if (onPaymentSuccess) {
        onPaymentSuccess();
      }
    } catch (error) {
      console.error('Error en el pago:', error);
      // Manejar el error (mostrar mensaje al usuario, etc.)
      alert(error instanceof Error ? error.message : 'Error desconocido en el pago');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button 
      onClick={handlePayment} 
      disabled={loading}
      className={`w-full brutalist-border p-4 flex items-center space-x-4 hover:text-kaya-accent block text-inherit no-underline text-2xl font-bold mb-6 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <span className='text-2xl'>📲</span>
      <span className='text-2xl p-2'>{loading ? 'Procesando...' : 'Mercado Pago, Efectivo o Tarjeta'}</span>
    </button>
  );
};

export default MercadoPagoButton;
