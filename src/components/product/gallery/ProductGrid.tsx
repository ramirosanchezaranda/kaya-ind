import React from 'react';
import ProductCard from '../ProductCard';
import { products } from '../../../data/products';

const ProductGrid: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {products.map((product) => (
      <div key={product.id} data-aos="fade-up">
        <ProductCard product={product} />
      </div>
    ))}
  </div>
);

export default ProductGrid;
