import React, { useEffect } from 'react';
import NavBar from '@/components/navbar/NavBar';
import Head from 'next/head';
import dynamic from 'next/dynamic';

// Dynamically import RegisterForm component
const RegisterForm = dynamic(() => 
  import('../components/footer/forms/RegisterForm'), {
  ssr: false,
});

export default function RegistroPage() {
  useEffect(() => {
    // Initialize AOS (Animate on Scroll) if it's being used
    if (typeof window !== 'undefined') {
      const initAOS = async () => {
        const AOSModule = await import('aos');
        AOSModule.init();
      };
      initAOS();
    }
  }, []);

  return (
    <>
    <NavBar />
      <Head>
        <title>Registro - Kaya Indumentaria</title>
        <meta name="description" content="Registro de usuarios en Kaya Indumentaria" />
      </Head>
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <h1 
            className="text-4xl font-bold mb-8" 
            data-aos="fade-right"
          >
            REGISTRO
          </h1>
          <RegisterForm />
        </div>
      </div>
    </>
  );
}