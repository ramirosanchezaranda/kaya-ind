import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import NavBar from '@/components/navbar/NavBar';
import Payment from '../../components/payment/Payment';
import { formatPrice, products } from '../../data/products';
import CartItemList from './CartItemList';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  size?: string;
}

const CheckoutPage: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      // Un carrito guardado puede tener nombres o precios viejos: valen los del catálogo
      const saved: CartItem[] = JSON.parse(savedCart);
      setCart(
        saved.flatMap((item) => {
          const product = products.find(({ id }) => id === item.id);
          return product ? [{ ...item, name: product.name, price: product.price, image: product.image }] : [];
        }),
      );
    }
  }, []);

  const saveCart = (updated: CartItem[]) => {
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const updateQuantity = (index: number, quantity: number) => {
    if (quantity < 1) return;
    saveCart(cart.map((item, i) => (i === index ? { ...item, quantity } : item)));
  };

  const removeFromCart = (index: number) => saveCart(cart.filter((_, i) => i !== index));

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <>
      <Head>
        <title>Checkout - Kaya Indumentaria</title>
      </Head>
      <NavBar />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="mt-12 text-3xl font-bold mb-6">Finalizar Compra</h1>
          
          <div className="bg-kaya-dark/50 p-6 brutalist-border mb-6">
            <h2 className="text-xl font-mono mb-4">Resumen de la compra</h2>
            
            <div id="cart-summary" className="space-y-4">
              <CartItemList 
                cart={cart} 
                updateQuantity={updateQuantity} 
                removeFromCart={removeFromCart} 
              />
            </div>

            <div className="border-t border-gray-200 mt-4 pt-4 space-y-2">
              <div className="flex justify-between font-mono">
                <span>Total:</span>
                <span id="cart-total">{formatPrice(calculateTotal())}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <Payment cart={cart} total={calculateTotal()} />
          </div>
        </div>
      </main>
    </>
  );
};

export default CheckoutPage;