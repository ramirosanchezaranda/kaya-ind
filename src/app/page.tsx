"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useEffect } from 'react';
import Head from 'next/head';
import Footer from '../components/footer/Footer';
import Navbar from '../components/navbar/NavBar';
import ThemeToggle from '../components/navbar/ThemeToggle';
import ProductCard from '../components/product/ProductCard';
import { products } from '../data/products';

export default function HomePage() {
  const featuredProducts = products;

  useEffect(() => {
    // Initialize AOS (Animate on Scroll) if it's being used
    if (typeof window !== 'undefined') {
      const initAOS = async () => {
        const AOSModule = await import('aos');
        AOSModule.init(); // Initialize AOS
      };
      initAOS();
    }
  }, []);

  return (
    <>
      <Head>
        <title>Kaya Indumentaria - Inicio</title>
      </Head>
      
      <main>
        <Navbar />
        <ThemeToggle />
        <section className="y2k-hero relative">
          <video 
            className="video-background absolute inset-0 w-full h-full object-cover"
            autoPlay 
            loop 
            muted 
            playsInline
          >
            <source src="/kaya-ind-bckg2.webm" type="video/webm" />
          </video>

          <div className="hero-image-container relative z-10 glass-section w-full h-full mb-8">
            <Image 
              src="/products/hero-Photoroom.png" 
              alt="Imagen de fondo"
              layout="fill"
              objectFit="contain"
              className="hero-main-image"
            />
          </div>

          <div className="hero-content relative z-10 text-white text-center">
            <h1 className="hero-title text-5xl font-bold mb-4">Kaya Indumentaria</h1>
            <p className="hero-subtitle text-2xl mb-8">Vanguardia en estilo</p>
            <div className="hero-buttons">
              <button 
                onClick={() => {
                  document.querySelector('footer')?.scrollIntoView({ 
                    behavior: 'smooth' 
                  });
                }}
                className="hero-button brutalist-border px-8 py-4 text-xl inline-block mt-8 mr-4"
              >
                Contacto
              </button>
              <Link 
                href="/galeria" 
                className="hero-button text-kaya-accent px-8 py-4 text-xl inline-block mt-8"
              >
                Galería
              </Link>
            </div>
          </div>
        </section>

        {/* Sección de productos destacados */}
        <section className="featured-products relative z-10">
          <div className="section-spacing">
            <div className="glass-section">
              <h2 className="text-4xl font-bold mb-12 brutalist-border inline-block px-4 py-2">
                DESTACADOS
              </h2>
              <div className="product-grid grid grid-cols-1 md:grid-cols-3 gap-4">
                {featuredProducts.map((product) => (
                  <div 
                    key={product.id} 
                    className="product-card-wrapper"
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sección con enlace a la galería */}
        <div className="container mx-auto px-4 text-center pb-20 relative z-10">
          <Link 
            href="/galeria" 
            className="brutalist-border px-8 py-4 text-xl inline-block"
          >
            EXPLORAR COLECCIÓN
          </Link>
        </div>
        <section>
        <Footer />
        </section>
      </main>
    </>
  );
}