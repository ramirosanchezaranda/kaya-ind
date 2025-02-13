import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { products } from '../../data/products';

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
  if (!products) {
    return null; // or return a placeholder/error component
  }

  return (
    <div className="product-card align-center border-brutalist p-4">
      <Link href={`/product/${product.id}`}>
        <div className="product-card-content border-brutalist p-4">
          <Image 
            src={product.image || '/images/placeholder-product.png'} 
            alt={product.name || 'Product Image'} 
            width={250} 
            height={250} 
            className="product-image"
          />
          <div className="product-details border-brutalist p-4">
            <h3>{product.name || 'Unnamed Product'}</h3>
            <p>${(product.price || 0).toFixed(2)}</p>
          </div>
          <Link
            href={`/product/${product.id}`}
            className='brutalist-border mb-4 p-2'
          >
            ver producto
          </Link>
          <button
            onClick={() => {
              // TODO: Implement cart functionality
              console.log(`Adding product ${product.id} to cart`);
              // You might want to use a state management solution or context for cart
            }}
            className='brutalist-border mb-4 p-2'
          >
            agregar al carrito
          </button>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
