import React from 'react';
import Layout from '../../../layouts/Layout';
import ProductDetail from '../../../components/product/ProductDetail';
import supabase from '../../../config/db';
import { PostgrestResponse, PostgrestError } from '@supabase/supabase-js';

// Define interface for raw product from database
interface RawProduct {
  id: number;
  nombre: string;
  imagen: string;
  price: number;
  description?: string;
  categoria: string;
}

// Fetch all products for static paths
export async function getStaticPaths() {
  const { data: products, error } = await supabase
    .from('productos')
    .select('id') as PostgrestResponse<Pick<RawProduct, 'id'>>;

  if (error) {
    console.error('Error fetching products:', error);
    return { paths: [], fallback: false };
  }

  const paths = (products || []).map((product: { id: number }) => ({
    params: { id: product.id.toString() }
  }));

  return { paths, fallback: false };
}

export async function getStaticProps({ params }: { params: { id: string } }) {
  try {
    const { data, error: supabaseError } = await supabase
      .from('productos')
      .select('*')
      .eq('id', params.id)
      .single() as { data: RawProduct | null; error: PostgrestError | null };

    if (supabaseError) throw supabaseError;

    if (data) {
      const product = {
        id: data.id,
        name: data.nombre,
        image: data.imagen,
        price: data.price,
        description: data.description || `${data.nombre} - Un producto exclusivo de Kaya Indumentaria`,
        sizes: ['S', 'M', 'L', 'XL']
      };

      return {
        props: { product }
      };
    }

    return {
      notFound: true
    };
  } catch (error) {
    console.error('Error in getStaticProps:', error);
    return {
      notFound: true
    };
  }
}

// Define interface for ProductPage props
interface ProductPageProps {
  product: {
    id: number;
    name: string;
    image: string;
    price: number;
    description: string;
    sizes: readonly string[];
  }
}

// ProductPage component
const ProductPage: React.FC<ProductPageProps> = ({ product }) => {
  return (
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
}

export default ProductPage;