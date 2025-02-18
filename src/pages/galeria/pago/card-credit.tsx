import React from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import NavBar from '@/components/navbar/NavBar';

// Dynamically import components to handle client-side rendering
const PaymentForms = dynamic(() => import('../../../components/payment/PaymentForms'), {
  ssr: false,
});
const Cards = dynamic(() => import('../../../components/payment/Cards'), {
  ssr: false,
});

export default function CreditCardPayment() {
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
              <Cards />
              <PaymentForms />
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