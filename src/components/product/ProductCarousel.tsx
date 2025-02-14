import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface ProductItem {
  id: number;
  name: string;
  price: number;
  image: string;
  alt: string;
}

const ProductCarousel: React.FC = () => {
  const featuredProducts: ProductItem[] = [
    {
      id: 3,
      name: 'Remera Oversize',
      price: 15000,
      image: '/products/3.png',
      alt: 'Remera Oversize'
    },
    {
      id: 10,
      name: 'Pantalón Cargo',
      price: 25000,
      image: '/products/10.png',
      alt: 'Pantalón Cargo'
    },
    {
      id: 1,
      name: 'Hoodie Essential',
      price: 20000,
      image: '/products/1.png',
      alt: 'Hoodie Essential'
    }
  ];

  return (
    <div className="w-full py-12 bg-kaya-dark/5">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-8">Productos Destacados</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <Link 
              key={product.id} 
              href={`/galeria/producto/${product.id}`} 
              className="brutalist-border bg-white hover:scale-105 transition-transform"
            >
              <div className="relative aspect-square">
                <Image 
                  src={product.image}
                  alt={product.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold">{product.name}</h3>
                <p className="text-kaya-accent font-mono">
                  ${product.price.toLocaleString()}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCarousel;