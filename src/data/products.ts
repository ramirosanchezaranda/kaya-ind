export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  sizes: readonly string[];
  category: string;
}

const letters = ['S', 'M', 'L', 'XL'] as const;
const numbers = ['28', '30', '32', '34', '36'] as const;

// El catálogo de src/db/productos_data.sql, sin las filas repetidas. Vive en el
// código para que la tienda funcione sin depender de una base de datos.
export const products: readonly Product[] = [
  {
    id: 1,
    name: 'Chaqueta Oversized',
    price: 89.99,
    image: '/products/Monitos-Back.jpg',
    description: 'Chaqueta oversized con diseño brutalista. Confeccionada en algodón de alta calidad con detalles industriales y costuras expuestas. Perfecta para un look urbano y contemporáneo.',
    sizes: letters,
    category: 'Jackets',
  },
  {
    id: 2,
    name: 'Pantalón Cargo',
    price: 69.99,
    image: '/products/remera-gatitoantipoli.jpg',
    description: 'Pantalón cargo con múltiples bolsillos y detalles técnicos. Diseño versátil y funcional con un toque brutalista distintivo.',
    sizes: numbers,
    category: 'Pants',
  },
  {
    id: 3,
    name: 'Camiseta Gráfica',
    price: 39.99,
    image: '/products/SUMO-BACK.jpg',
    description: 'Camiseta con diseño gráfico exclusivo inspirado en la arquitectura brutalista. 100% algodón orgánico con corte relajado.',
    sizes: letters,
    category: 'T-Shirts',
  },
  ...(
    [
      [4, 'Remera Gráfica', 99.99, '/products/Monitos-Back.jpg', letters, 'T-Shirts'],
      [6, 'Chaqueta Gráfica', 39.99, '/products/SUMO-BACK.jpg', letters, 'Jackets'],
      [7, 'Pantalón Gráfico', 59.99, '/products/remera-gatitoantipoli.jpg', numbers, 'Pants'],
      [8, 'Pantalón Oversized', 49.99, '/products/SUMO-BACK.jpg', numbers, 'Pants'],
    ] as const
  ).map(([id, name, price, image, sizes, category]) => ({
    id,
    name,
    price,
    image,
    sizes,
    category,
    description: `${name} - Un producto exclusivo de Kaya Indumentaria`,
  })),
];
