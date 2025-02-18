import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import supabase from '../../config/db';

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
  updateQuantity: (productId: number, newQuantity: number) => void;
  removeFromCart: (productId: number) => void;
}

const DEFAULT_IMAGE = '/default-product-image.png';

const CartItemList: React.FC<CartItemListProps> = ({ cart, updateQuantity, removeFromCart }) => {
  const [fullCartItems, setFullCartItems] = useState<CartItem[]>(cart);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    const fetchCartItemDetails = async () => {
      // Only fetch on client-side
      if (typeof window === 'undefined') return;

      try {
        // Ensure cart is not empty before fetching
        if (cart.length === 0) return;

        const fetchedItems = await Promise.all(
          cart.map(async (cartItem) => {
            // Ensure supabase is available
            if (!supabase) {
              console.warn('Supabase client not initialized');
              return cartItem;
            }

            const { data, error } = await supabase
              .from('productos')
              .select('*')
              .eq('id', cartItem.id)
              .single();

            if (error) {
              console.error(`Error fetching product ${cartItem.id}:`, error);
              return cartItem;
            }

            // Safely map data, providing fallbacks
            return {
              ...cartItem,
              name: data?.nombre || cartItem.name,
              image: data?.imagen || cartItem.image || DEFAULT_IMAGE,
              price: data?.price || cartItem.price,
            };
          })
        );

        setFullCartItems(fetchedItems);
      } catch (error) {
        console.error('Error in fetchCartItemDetails:', error);
        // Fallback to original cart items
        setFullCartItems(cart);
      }
    };

    fetchCartItemDetails();
  }, [cart]);

  // Render nothing on server-side to prevent hydration mismatches
  if (!isClient) return null;

  return (
    <div className="cart-item-list">
      {fullCartItems.map((item) => (
        <div key={item.id} className="flex items-center justify-between border-b py-4">
          <div className="flex items-center space-x-4">
            <Image 
              src={item.image || DEFAULT_IMAGE} 
              alt={item.name} 
              width={80} 
              height={80} 
              className="object-cover rounded-md"
              onError={(e) => {
                const imgElement = e.target as HTMLImageElement;
                imgElement.src = DEFAULT_IMAGE;
              }}
            />
            <div>
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p className="text-gray-600">Precio: ${item.price.toFixed(2)}</p>
              {item.size && <p className="text-gray-500">Talle: {item.size}</p>}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <button 
                onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                className="bg-gray-200 px-2 py-1 rounded"
              >
                -
              </button>
              <span className="mx-2">{item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="bg-gray-200 px-2 py-1 rounded"
              >
                +
              </button>
            </div>
            <button 
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 hover:text-red-700"
            >
              Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CartItemList;
