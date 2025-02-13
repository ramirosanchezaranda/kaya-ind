import React, { useState, useEffect } from 'react';
import ProductCard from '../ProductCard';
import supabase from '../../../config/db';

// Define a type for the product structure
type Product = {
  id: number;
  name: string;
  image: string;
  price: number;
  category: string;
};

const ProductGrid: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [tableInfo, setTableInfo] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // First, get table information
        const { data: tableData, error: tableError } = await supabase
          .from('productos')
          .select()
          .limit(1);

        if (tableError) {
          console.error('Error fetching table information:', tableError);
          setError(tableError.message);
          return;
        }

        if (tableData && tableData.length > 0) {
          const columnsInfo = Object.keys(tableData[0]).join(', ');
          setTableInfo(columnsInfo);
          console.log('Columnas en la tabla productos:', columnsInfo);
        }

        // Then, fetch products
        const { data, error: supabaseError } = await supabase
          .from('productos')
          .select();

        if (supabaseError) throw supabaseError;
        
        // Map column names to match ProductCard
        const mappedProducts = data?.map(product => ({
          id: product.id,
          name: product.nombre,
          image: product.imagen,
          price: product.price,
          category: product.categoria
        })) || [];

        setProducts(mappedProducts);
      } catch (e: unknown) {
        console.error('Error al cargar productos:', e);
        setError(e instanceof Error ? e.message : String(e));
      }
    };

    fetchProducts();
  }, []);

  if (error) {
    return (
      <div className="text-center p-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg">
          <p className="font-bold text-lg mb-2">Error al cargar productos</p>
          <p>{error}</p>
          {tableInfo && (
            <p className="mt-2">
              <strong>Columnas disponibles en la tabla:</strong> {tableInfo}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product) => (
        <div key={product.id} data-aos="fade-up">
          <ProductCard
            product={product} // Pass the entire product object
          />
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;