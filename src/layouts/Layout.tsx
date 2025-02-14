import React from 'react';
import Head from 'next/head';
import Navbar from '../components/navbar/NavBar';
import Footer from '../components/footer/Footer';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import AOS from 'aos';

interface LayoutProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ title, description, children }) => {
  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 800,
      once: true,
      offset: 50
    });

    // Theme management
    const theme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, []);

  return (
    <>
      <Head>
        <meta charSet="UTF-8" />
        <meta name="description" content={description || "Kaya Indumentaria - Vanguardia en estilo"} />
        <meta name="viewport" content="width=device-width" />
        <link rel="icon" type="image/svg+xml" href="/images/kaya-ind-favicon.jpg" />
        <title>{`Kaya Indumentaria | ${title}`}</title>
      </Head>
      <div lang="es" className="scroll-smooth dark:bg-gray-900">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </div>
    </>
  );
};

export default Layout;
