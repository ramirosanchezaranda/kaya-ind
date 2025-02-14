import React, { useEffect } from 'react';
import Head from 'next/head';
import NavBar from '@/components/navbar/NavBar';
import Link from 'next/link';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS styles

export default function InformacionPago() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
    });
  }, []);

  return (
    <>
      <NavBar />
      <Head>
        <title>Información de Pago - Kaya Indumentaria</title>
      </Head>
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-md mx-auto p-6 brutalist-border bg-kaya-dark/50 aos-init aos-animate">
          <h1 className="text-4xl font-bold mb-8" data-aos="fade-right">INFORMACIÓN DE PAGO</h1>
          <div className="bg-kaya-dark/50 aos-init aos-animate">
            <h2 className="text-2xl font-bold mb-6 p-4 bg-kaya-dark/50 aos-init aos-animate">Información de Pago por Transferencia</h2>
            <br />
            
            <div className="space-y-6">
              <div className=" brutalist-border bg-kaya-dark/50 aos-init aos-animate p-4">
                <h3 className="text-lg font-semibold mb-2">Datos Bancarios</h3>
                <br />
                <div className="space-y-2">
                  <p><strong>Banco:</strong> Banco Ejemplo</p>
                  <p><strong>Tipo de Cuenta:</strong> Cuenta Corriente</p>
                  <p><strong>Número de Cuenta:</strong> 1234567890</p>
                  <p><strong>CBU:</strong> 0123456789012345678901</p>
                  <p><strong>CUIT:</strong> 30-12345678-9</p>
                </div>
              </div>

              <div className="brutalist-border bg-kaya-dark/50 aos-init aos-animate p-4">
                <h3 className="text-lg font-semibold mb-2">Instrucciones</h3>
                <ol className="list-decimal list-inside space-y-2">
                  <li>Realiza la transferencia por el monto total de tu compra</li>
                  <li>Guarda el comprobante de transferencia</li>
                  <li>Envía el comprobante por WhatsApp o correo electrónico</li>
                  <li>Incluye tu nombre completo y número de pedido</li>
                  <li>Espera la confirmación de nuestro equipo</li>
                </ol>
              </div>

              <div className="brutalist-border bg-kaya-dark/50 aos-init aos-animate p-4">
                <h3 className="text-lg font-semibold mb-2">Contacto</h3>
                <div className="space-y-2"> 
                  <p>
                    <strong>WhatsApp:</strong>{' '}
                    <Link 
                      href="https://wa.me/+541234567890" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-kaya-accent hover:underline"
                    >
                      +54 123 456-7890
                    </Link>
                  </p>
                  <p>
                    <strong>Email:</strong>{' '}
                    <Link 
                      href="mailto:pagos@kayaindumentaria.com" 
                      className="text-kaya-accent hover:underline"
                    >
                      pagos@kayaindumentaria.com
                    </Link>
                  </p>
                </div>
              </div>

              <div className="brutalist-border bg-kaya-dark/50 aos-init aos-animate p-4">
                <h3 className="text-lg font-semibold mb-2">Importante</h3>
                <ul className="list-disc list-inside space-y-2 text-sm">
                  <li>El envío se realizará una vez confirmado el pago</li>
                  <li>Los datos bancarios son exclusivos para transferencias</li>
                  <li>Verifica los datos antes de realizar la transferencia</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}