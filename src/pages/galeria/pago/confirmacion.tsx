import React from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';

// Dynamically import PaymentConfirmation to handle client-side rendering
const PaymentConfirmation = dynamic(() => 
  import('../../../components/payment/PaymentConfirmation'), {
  ssr: false,
});

export default function PaymentConfirmationPage() {
  return (
    <>
      <Head>
        <title>Confirmación de Pago - Kaya Indumentaria</title>
      </Head>
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <PaymentConfirmation />
        </div>
      </div>
    </>
  );
}