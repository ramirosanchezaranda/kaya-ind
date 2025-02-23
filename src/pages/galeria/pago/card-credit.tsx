import React, { useState } from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import NavBar from '@/components/navbar/NavBar';

// Dynamically import components to handle client-side rendering
const Cards = dynamic(() => import('../../../components/payment/Cards'), {
  ssr: false,
});

interface CardData {
  cardNumber: string;
  expiryDate: string;
  cvc: string;
  cardholderName: string;
}

export default function CreditCardPayment() {
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [cardData, setCardData] = useState<CardData | null>(null);

  const handleCardDataChange = (data: CardData) => {
    setCardData(data);
  };

  const handlePaymentSubmission = async () => {
    if (!cardData) return;

    setIsProcessingPayment(true);
    try {
      // Aquí iría la lógica de procesamiento del pago
      console.log('Procesando pago con los datos:', cardData);
      
      // Simulamos un proceso de pago
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Si el pago es exitoso
      alert('¡Pago procesado con éxito!');
      
    } catch (error) {
      console.error('Error al procesar el pago:', error);
      alert('Hubo un error al procesar el pago. Por favor, intente nuevamente.');
    } finally {
      setIsProcessingPayment(false);
    }
  };
  return (
    <>
      <NavBar />
      <Head>
        <title>Formulario de Pago - Kaya Indumentaria</title>
        <style>{`
          .payment-form-container {
            padding: 1rem;
            border-radius: 0.5rem;
            background-color: rgba(var(--kaya-accent-rgb), 0.3);
          }
        `}</style>
      </Head>
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold mb-6 mt-20">Formulario de Pago</h1>
          
          <div className="bg-kaya-dark/50 p-6 brutalist-border">
            <h2 className="text-xl mb-4">Pago con Tarjeta de Crédito/Débito</h2>
            
            <div className="payment-form-container">
              <Cards
                onCardDataChange={handleCardDataChange}
                onSubmitPayment={handlePaymentSubmission}
                isLoading={isProcessingPayment}
              />
            </div>
          </div>

          <div className="mt-6 bg-kaya-dark/50 p-4 brutalist-border text-center">
            <p className="text-sm">
              Tus datos de pago están protegidos con encriptación de extremo a extremo.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}