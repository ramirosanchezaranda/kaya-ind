import React from 'react';
import type { GetStaticPaths, GetStaticProps } from 'next';
import Layout from '../../../layouts/Layout';
import ProductDetail from '../../../components/product/ProductDetail';
import { products, type Product } from '../../../data/products';

export const getStaticPaths: GetStaticPaths = () => ({
  paths: products.map(({ id }) => ({ params: { id: String(id) } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ product: Product }> = ({ params }) => {
  const product = products.find(({ id }) => String(id) === params?.id);
  return product ? { props: { product } } : { notFound: true };
};

const ProductPage: React.FC<{ product: Product }> = ({ product }) => (
  <Layout title={product.name}>
    <ProductDetail
      id={product.id}
      name={product.name}
      price={product.price}
      image={product.image}
      description={product.description}
      sizes={product.sizes}
    />
  </Layout>
);

export default ProductPage;
