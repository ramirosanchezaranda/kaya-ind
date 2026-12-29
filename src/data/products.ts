export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  sizes: readonly string[];
  category: string;
}

const sizes = ['S', 'M', 'L', 'XL'] as const;

// El catálogo vive en el código para que la tienda funcione sin depender de una
// base de datos. Los precios son los de src/db/productos_data.sql.
export const products: readonly Product[] = [
  {
    id: 1,
    name: 'Remera Me iré a patinar',
    price: 89.99,
    image: '/products/Monitos-Back.jpg',
    description: 'Remera negra con estampa blanca en la espalda: dos monos en patineta y la frase «Me iré a patinar con mis amigos y a tomar algo cerca del río».',
    sizes,
    category: 'Remeras',
  },
  {
    id: 2,
    name: 'Remera Love Cats Hate Cops',
    price: 69.99,
    image: '/products/remera-gatitoantipoli.jpg',
    description: 'Remera negra con estampa a color en la espalda: un gatito con un corazón sobre un círculo rosa.',
    sizes,
    category: 'Remeras',
  },
  {
    id: 3,
    name: 'Remera After Chabón',
    price: 39.99,
    image: '/products/SUMO-BACK.jpg',
    description: 'Remera negra con estampa blanca y roja en la espalda: «1987, After Chabón».',
    sizes,
    category: 'Remeras',
  },
  {
    id: 4,
    name: "Remera That's What She Said",
    price: 99.99,
    image: '/products/2.png',
    description: 'Remera negra con la frase «That’s what she said» repetida en la espalda.',
    sizes,
    category: 'Remeras',
  },
  {
    id: 6,
    name: 'Buzo Riquelme',
    price: 39.99,
    image: '/products/buzo-riquelme-Photoroom.png',
    description: 'Buzo negro con el retrato de Riquelme estampado en la espalda.',
    sizes,
    category: 'Buzos',
  },
  {
    id: 7,
    name: 'Remera Volvió en forma de fichas',
    price: 59.99,
    image: '/products/23.png',
    description: 'Remera negra con estampa a color en la espalda: tazos de Alf y la frase «Volvió en forma de fichas».',
    sizes,
    category: 'Remeras',
  },
  {
    id: 8,
    name: 'Bolsa Me iré a patinar',
    price: 49.99,
    image: '/products/10.png',
    description: 'Bolsa de tela clara con los monos en patineta y la frase «Me iré a patinar con mis amigos y a tomar algo cerca del río».',
    sizes: ['Único'],
    category: 'Bolsas',
  },
];
