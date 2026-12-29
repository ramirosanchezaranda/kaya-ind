import React from 'react';
import Image from 'next/image';
import { formatPrice } from '../../data/products';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  size?: string;
}

interface CartItemListProps {
  cart: CartItem[];
  updateQuantity: (index: number, newQuantity: number) => void;
  removeFromCart: (index: number) => void;
}

const CartItemList: React.FC<CartItemListProps> = ({ cart = [], updateQuantity, removeFromCart }) => {
  return (
    <div className="cart-item-list">
      {cart.length > 0 ? (
        cart.map((item, index) => (
          <div key={`${item.id}-${item.size}`} className="flex flex-wrap items-center justify-between gap-4 border-b py-4">
            <div className="flex items-center space-x-4">
              <Image 
                src={item.image} 
                alt={item.name} 
                width={80} 
                height={80} 
                className="object-cover rounded-md"
              />
              <div>
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-gray-600">Precio: {formatPrice(item.price)}</p>
                {item.size && <p className="text-gray-500">Talle: {item.size}</p>}
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <button 
                  onClick={() => updateQuantity(index, Math.max(1, item.quantity - 1))}
                  className="bg-gray-200 min-w-11 min-h-11 rounded"
                  aria-label={`Quitar uno de ${item.name}`}
                >
                  -
                </button>
                <span className="mx-2">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(index, item.quantity + 1)}
                  className="bg-gray-200 min-w-11 min-h-11 rounded"
                  aria-label={`Agregar uno de ${item.name}`}
                >
                  +
                </button>
              </div>
              <button 
                onClick={() => removeFromCart(index)}
                className="min-h-11 text-red-500 hover:text-red-700"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))
      ) : (
        <div className="text-center py-8 text-gray-500">
          Tu carrito está vacío
        </div>
      )}
    </div>
  );
}

export default CartItemList;
