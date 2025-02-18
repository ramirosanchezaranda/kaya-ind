import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { SupabaseClient, createClient, PostgrestError } from '@supabase/supabase-js';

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

interface RawProduct {
  id: number;
  nombre: string;
  imagen: string;
  price: number;
  categoria: string;
}

const DEFAULT_IMAGE = '/default-product-image.png';

const CartItemList: React.FC<CartItemListProps> = ({ cart = [], updateQuantity, removeFromCart }) => {
  console.log('Received removeFromCart function:', removeFromCart);
  const [fullCartItems, setFullCartItems] = useState<CartItem[]>(cart);
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);

  useEffect(() => {
    console.log('Cart prop changed:', cart);
    setFullCartItems(cart);
  }, [cart]);

  useEffect(() => {
    const initSupabase = async () => {
      try {
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
        const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

        if (!supabaseUrl || !supabaseKey) {
          console.warn('Supabase environment variables are missing');
          return;
        }

        const supabaseClient = createClient(supabaseUrl, supabaseKey, {
          auth: {
            autoRefreshToken: true,
            persistSession: true
          }
        });

        setSupabase(supabaseClient);
      } catch (error) {
        console.error('Failed to initialize Supabase:', error);
      }
    };

    initSupabase();
  }, []);

  useEffect(() => {
    const fetchCartItemDetails = async () => {
      // Only fetch if Supabase is available and cart has items
      if (!supabase || cart.length === 0) return;

      try {
        const fetchedItems = await Promise.all(
          cart.map(async (cartItem) => {
            try {
              const { data, error } = await supabase
                .from('productos')
                .select('*')
                .eq('id', cartItem.id)
                .single() as { data: RawProduct | null; error: PostgrestError | null };

              if (error) {
                console.error(`Error fetching product ${cartItem.id}:`, error);
                return cartItem;
              }

              return {
                ...cartItem,
                name: data?.nombre || cartItem.name,
                image: data?.imagen || cartItem.image || DEFAULT_IMAGE,
                price: data?.price || cartItem.price,
              };
            } catch (itemError) {
              console.error(`Error processing cart item ${cartItem.id}:`, itemError);
              return cartItem;
            }
          })
        );

        setFullCartItems(fetchedItems);
      } catch (error) {
        console.error('Error in fetchCartItemDetails:', error);
        setFullCartItems(cart);
      }
    };

    fetchCartItemDetails();
  }, [cart, supabase]);

  return (
    <div className="cart-item-list">
      {fullCartItems.length > 0 ? (
        fullCartItems.map((item) => (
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
                onClick={() => {
                  console.log('Calling removeFromCart with id:', item.id);
                  removeFromCart(item.id);
                }}
                className="text-red-500 hover:text-red-700"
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
