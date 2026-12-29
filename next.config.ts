import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    // El registro se sacó: la tienda vende sin cuenta.
    return [
      { source: '/registro', destination: '/galeria', permanent: true },
      { source: '/galeria/pago/informacion-pago', destination: '/carrito/checkout', permanent: true },
    ];
  },
};

export default nextConfig;
