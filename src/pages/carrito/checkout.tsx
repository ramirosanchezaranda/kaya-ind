import React, { useState, useEffect } from 'react';
import PaymentMethodComponent from '../../components/payment/PaymentMethod';
import MercadoPagoButton from '../../components/payment/MercadoPagoButton.jsx';
import CartItemList from './CartItemList';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

const Checkout: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [promoCode, setPromoCode] = useState<string>('');

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return;

    const updatedCart = cart.map(item => 
      item.id === productId ? { ...item, quantity: newQuantity } : item
    );

    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const removeFromCart = (productId: string) => {
    const updatedCart = cart.filter(item => item.id !== productId);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handlePromoCodeApply = () => {
    // Placeholder for promo code logic
    alert(`Código promocional "${promoCode}" aplicado`);
  };

  const handleCheckout = () => {
    // Implement checkout logic
    console.log('Checkout initiated');
  };

  return (
    <div className="checkout-container">
      <h1>Finalizar Compra</h1>
      <CartItemList 
        cart={cart} 
        updateQuantity={updateQuantity} 
        removeFromCart={removeFromCart} 
      />
      <div className="total-section">
        <p>Total: ${calculateTotal().toFixed(2)}</p>
        <div className="promo-code-section">
          <input 
            type="text" 
            value={promoCode} 
            onChange={(e) => setPromoCode(e.target.value)} 
            placeholder="Código promocional" 
          />
          <button onClick={handlePromoCodeApply}>Aplicar</button>
        </div>
      </div>
      <div className="payment-methods">
        <PaymentMethodComponent />
        <MercadoPagoButton 
          total={calculateTotal()} 
          items={cart} 
          onPaymentSuccess={() => {
            console.log('Payment successful');
            // Add logic for successful payment
          }}
        />
      </div>
      <button onClick={handleCheckout}>Finalizar Compra</button>
    </div>
  );
};

export default Checkout;