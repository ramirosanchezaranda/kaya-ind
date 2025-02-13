import React from 'react';
import { useRouter } from 'next/router';
import Layout from '../../../layouts/Layout';
import ProductDetail from '../../../components/product/ProductDetail';
import supabase from '../../../config/db';

// Fetch all products for static paths
export async function getStaticPaths() {
  const { data: products, error } = await supabase
    .from('productos')
    .select('id');

  if (error) {
    console.error('Error fetching products:', error);
    return { paths: [], fallback: false };
  }

  const paths = products.map(product => ({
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
      .single();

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
    console.error('Error fetching product:', error);
    return {
      notFound: true
    };
  }
}

interface ProductPageProps {
  product: {
    id: number;
    name: string;
    image: string;
    price: number;
    description: string;
    sizes: string[];
  };
}

const ProductPage: React.FC<ProductPageProps> = ({ product }) => {
  const router = useRouter();

  if (router.isFallback) {
    return <div>Loading...</div>;
  }

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <Layout title={product.name}>
      <div className="pt-24 pb-12">
        <ProductDetail {...product} />
      </div>
    </Layout>
  );
};

export default ProductPage;