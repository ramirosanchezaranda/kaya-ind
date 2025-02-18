import React, { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import CartButton from '../payment/checkout/CartButton';
import Link from 'next/link';

const navItems = [
  { name: 'Inicio', path: '/' },
  { name: 'Galería', path: '/galeria' },
  { name: 'Nosotros', path: 'https://linktree-kayaind.vercel.app', external: true },
  { name: 'Registrarse', path: '/registro' },
];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const socialLinks = [
  { name: 'Instagram', url: 'https://www.instagram.com/indumentaria.kaya', icon: 'instagram.svg' },
  { name: 'WhatsApp', url: 'https://wa.me/5491138229376', icon: 'whatsapp.svg' },
];

const NavBar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="fixed w-full top-0 z-50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-neue font-bold container mx-auto brutalist-border">kaya.indumentaria</Link>
          </div>

          {/* Mobile menu button */}
          <button 
            id="menu-toggle" 
            className="md:hidden brutalist-border p-2 backdrop-blur-sm"
            onClick={toggleMobileMenu}
          >
            <span className="sr-only">Menu</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                d="M4 6h16M4 12h16M4 18h16" 
              />
            </svg>
          </button>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map(item => (
              <a key={item.path} href={item.path} className="brutalist-border px-4 py-2 hover:text-kaya-accent">
                {item.name}
              </a>
            ))}
            {/* Theme Toggle and Cart */}
            <div className="flex items-center gap-4">
              <CartButton />
              <ThemeToggle />
            </div>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full brutalist-border">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map(item => (
                <a 
                  key={item.path} 
                  href={item.path} 
                  className="block px-3 py-2 brutalist-border text-base font-medium hover:bg-red-800 dark:hover:bg-gray-700"
                >
                  {item.name}
                </a>
              ))}
              <div className="flex justify-center items-center space-x-4 py-4">
                <CartButton />
                <ThemeToggle />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;