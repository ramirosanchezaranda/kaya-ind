import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import NavBar from '@/components/navbar/NavBar';

export default function Custom404() {
  return (
    <>
    <NavBar />
      <Head>
        <title>Página no encontrada - Kaya Indumentaria</title>
      </Head>
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">404</h1>
          <p className="text-xl mb-8">Página no encontrada</p>
          <Link 
            href="/" 
            className="text-blue-500 hover:text-blue-700"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </>
  );
}
