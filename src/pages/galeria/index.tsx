import React, { useEffect } from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import NavBar from '@/components/navbar/NavBar';

// Dynamically import components
const ProductGrid = dynamic(
  () => import('../../components/product/gallery/ProductGrid').then((mod) => mod.default),
  {
    ssr: false,
    loading: () => <div>Loading...</div>,
  }
);

const GalleryPage = () => {
  useEffect(() => {
    // Initialize AOS
    import('aos').then((AOS) => {
      AOS.init({
        duration: 1000, // Animation duration
        once: true, // Only animate elements once
      });
    });
  }, []);

  return (
    <>
      <Head>
        <title>Galería - Kaya Indumentaria</title>
        <meta name="description" content="Galería de productos de Kaya Indumentaria" />
      </Head>
      <NavBar />
      <main>
        <div className="pt-24 pb-12">
          <div className="container mx-auto px-4">
            <h1 
              className="text-4xl font-bold mb-8" 
              data-aos="fade-right"
            >
              GALERÍA
            </h1>
            <ProductGrid />
          </div>
        </div>
      </main>
    </>
  );
}

export default GalleryPage;