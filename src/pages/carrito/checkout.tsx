import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import NavBar from '@/components/navbar/NavBar';
import MercadoPagoButton from '../../components/payment/MercadoPagoButton';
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
  const [promoCode, setPromoCode] = useState<string>('');

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) return;

    const updatedCart = cart.map(item => 
      item.id === productId ? { ...item, quantity: newQuantity } : item
    );

    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const removeFromCart = (productId: number) => {
    console.log('Removing product with ID:', productId);
    console.log('Current cart before removal:', cart);
    
    setCart(prevCart => {
      const updatedCart = prevCart.filter(item => item.id !== productId);
      console.log('Updated cart after removal:', updatedCart);
      
      try {
        localStorage.setItem('cart', JSON.stringify(updatedCart));
      } catch (error) {
        console.error('Error updating localStorage:', error);
      }
      
      return updatedCart;
    });
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handlePromoCodeApply = () => {
    // List of valid promo codes and their discounts
    const validPromoCodes: { [key: string]: number } = {
      'KAYA10': 0.10,  // 10% off
      'PRIMERA': 0.15, // 15% off for first purchase
      'VERANO2024': 0.20 // 20% off summer sale
    };

    // Trim and convert to uppercase for case-insensitive matching
    const trimmedPromoCode = promoCode.trim().toUpperCase();

    if (validPromoCodes[trimmedPromoCode]) {
      const discount = validPromoCodes[trimmedPromoCode];
      const totalBeforeDiscount = calculateTotal();
      const discountAmount = totalBeforeDiscount * discount;
      const totalAfterDiscount = totalBeforeDiscount - discountAmount;

      // You could update state or show a success message
      alert(`Código promocional aplicado: ${trimmedPromoCode}
Descuento: $${discountAmount.toFixed(2)}
Nuevo total: $${totalAfterDiscount.toFixed(2)}`);

      // Optional: You might want to store the applied discount in state
      // setAppliedDiscount(discountAmount);
    } else {
      alert('Código promocional inválido');
    }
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

            <div className="mt-4 pt-4">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  id="promo-code" 
                  placeholder="Código promocional"
                  className="flex-1 min-w-0 p-2 bg-kaya-dark brutalist-border focus:outline-none font-mono"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
                <button 
                  id="apply-promo"
                  className="px-4 py-2 bg-kaya-dark brutalist-border hover:text-kaya-accent font-mono"
                  onClick={handlePromoCodeApply}
                >
                  Aplicar
                </button>
              </div>
            </div>

            <div className="border-t border-gray-200 mt-4 pt-4 space-y-2">
              <div className="flex justify-between font-mono">
                <span>Total:</span>
                <span id="cart-total">${calculateTotal().toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <MercadoPagoButton cart={cart} total={calculateTotal()} />
          </div>
        </div>
      </main>
    </>
  );
};

export default CheckoutPage;