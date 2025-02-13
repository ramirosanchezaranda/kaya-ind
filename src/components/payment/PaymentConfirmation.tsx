import React from 'react';
import Link from 'next/link';

const PaymentConfirmation: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto p-6 brutalist-border bg-kaya-dark/50" data-aos="fade-up">
      <div className="text-center space-y-6">
        <div className="text-6xl mb-4">✅</div>
        <h2 className="text-2xl font-bold">¡Pago Confirmado!</h2>
        <p className="font-mono">Tu pedido ha sido procesado exitosamente.</p>
        
        <div className="brutalist-border p-4 mt-8">
          <h3 className="text-xl font-bold mb-4">Detalles del Pedido</h3>
          <div className="space-y-2 font-mono">
            <p>Número de Orden: #KY12345</p>
            <p>Estado: Procesando</p>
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