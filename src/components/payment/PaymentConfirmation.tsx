import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

const PaymentConfirmation: React.FC = () => {
  const router = useRouter();
  const [paymentAmount, setPaymentAmount] = useState<string>('');
  const [orderId, setOrderId] = useState<string>('');

  useEffect(() => {
    const { 
      payment_id,
      status,
      collection_status,
      merchant_order_id
    } = router.query;

    // Verificar si viene de Mercado Pago
    const isFromMercadoPago = payment_id && (status === 'approved' || collection_status === 'approved');

    if (isFromMercadoPago) {
      // Si viene de Mercado Pago con pago aprobado
      const amount = localStorage.getItem('kaya_payment_amount');
      setPaymentAmount(amount || 'No disponible');
      setOrderId(payment_id as string);

      // Limpiar localStorage
      localStorage.removeItem('kaya_payment_pending');
      localStorage.removeItem('kaya_payment_amount');
    } else {
      // Si no viene de un pago aprobado, verificar localStorage
      const isPending = localStorage.getItem('kaya_payment_pending');
      const amount = localStorage.getItem('kaya_payment_amount');

      if (!isPending) {
        // Si no hay información de pago, redirigir a la galería
        router.push('/galeria');
        return;
      }

      if (amount) setPaymentAmount(amount);
    }
  }, [router]);
  return (
    <div className="max-w-2xl mx-auto p-6 brutalist-border bg-kaya-dark/50" data-aos="fade-up">
      <div className="text-center space-y-6">
        <div className="text-6xl mb-4">✅</div>
        <h2 className="text-2xl font-bold">¡Pago Confirmado!</h2>
        <p className="font-mono">Tu pedido ha sido procesado exitosamente.</p>
        
        <div className="brutalist-border p-4 mt-8">
          <h3 className="text-xl font-bold mb-4">Detalles del Pedido</h3>
          <div className="space-y-2 font-mono">
            <p>Número de Orden: #{orderId || 'Procesando...'}</p>
            <p>Estado: Aprobado</p>
            <p>Monto: ${paymentAmount || '0'}</p>
            <p>Tiempo estimado de entrega: 3-5 días hábiles</p>
          </div>
        </div>

        <Link
          href="/galeria"
          className="inline-block brutalist-border py-2 px-4 font-mono hover:text-kaya-accent mt-6"
        >
          VOLVER A LA GALERÍA
        </Link>
      </div>
    </div>
  );
};

export default PaymentConfirmation;