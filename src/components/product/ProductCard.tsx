import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '../../data/products';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product = {
    id: 0,
    name: 'Unnamed Product',
    price: 0,
    image: '/images/placeholder-product.png',
    category: '',
  } 
}) => {
  // Add null check
  if (!product) {
    return null; // or return a placeholder/error component
  }

  return (
    <div className="brutalist-border p-4 bg-kaya-dark hover:bg-kaya-dark/90 transition-all">
        <div className="border-brutalist p-4">
          <Image 
            src={product.image || '/images/placeholder-product.png'} 
            alt={product.name || 'Product Image'} 
            width={250} 
            height={250} 
            className="product-image w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
          />
          <div className="border-brutalist p-4 w-full place-items:center hover:text-kaya-accent">
            <h3>{product.name || 'Unnamed Product'}</h3>
            <p>{formatPrice(product.price || 0)}</p>
          </div>
          <Link
            href={`/galeria/producto/${product.id}`}
            className='brutalist-border mb-4 p-2 place-items:center hover:text-kaya-accent'
          >
            ver producto
          </Link>
        </div>
    </div>
  );
};

export default ProductCard;
