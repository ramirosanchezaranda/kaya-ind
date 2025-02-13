import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function PaymentFailure() {
  const router = useRouter();

  const handleGoBack = () => {
    router.back();
  };

  return (
    <>
      <Head>
        <title>Error en el Pago - Kaya Indumentaria</title>
      </Head>
      <main className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
          <div className="mb-6">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-16 w-16 text-red-500 mx-auto" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                d="M6 18L18 6M6 6l12 12" 
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Error en el Pago</h1>
          <p className="text-gray-600 mb-6">
            Lo sentimos, hubo un problema al procesar tu pago. Por favor, intenta nuevamente o contacta con nuestro servicio de atención al cliente.
          </p>
          <div className="space-y-3">
            <Link 
              href="/" 
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
            >
              Volver al inicio
            </Link>
            <button
              onClick={handleGoBack}
              className="block w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-6 rounded-lg transition-colors mt-3"
            >
              Intentar nuevamente
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
