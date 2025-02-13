import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function PendingPayment() {
  return (
    <>
      <Head>
        <title>Pago Pendiente - Kaya Indumentaria</title>
      </Head>
      <main className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
          <div className="mb-6">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-16 w-16 text-yellow-500 mx-auto" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" 
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Pago Pendiente</h1>
          <p className="text-gray-600 mb-6">
            Tu pago está siendo procesado. Una vez que se confirme, recibirás un correo electrónico con los detalles de tu compra.
          </p>
          <p className="text-sm text-gray-500 mb-6">
            Si elegiste pago en efectivo o transferencia, recuerda que tienes 24 horas para completar el pago.
          </p>
          <Link
            href="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
          >
            Volver al inicio
          </Link>
        </div>
      </main>
    </>
  );
}
