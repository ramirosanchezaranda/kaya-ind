import React, { useEffect } from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Dynamically import PaymentMethod component
const PaymentMethod = dynamic(() => 
  import('../../../components/payment/PaymentMethod'), {
  ssr: false,
});

export default function PaymentMethodPage() {
  useEffect(() => {
    // Initialize AOS 
    if (typeof window !== 'undefined') {
      AOS.init({
        duration: 800,
        once: true
      });
    }
  }, []);

  return (
    <>
      <Head>
        <title>Método de Pago - Kaya Indumentaria</title>
      </Head>
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <h1 
            className="text-4xl font-bold mb-8" 
            data-aos="fade-right"
          >
            MÉTODO DE PAGO
          </h1>
          <PaymentMethod />
        </div>
      </div>
    </>
  );
}