import React, { useState, useEffect } from 'react';
import { formatPrice } from '../../../data/products';

interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  // Add other relevant product properties
}

const CartButton: React.FC = () => {
  const [cart, setCart] = useState<Product[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    // Load cart from localStorage on component mount
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);


  const removeFromCart = (productId: string) => {
    const updatedCart = cart.filter(item => item.id !== productId);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    updateCartUI(updatedCart);
  };

  const updateCartUI = (currentCart: Product[]) => {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
      cartCountElement.textContent = currentCart.length.toString();
    }
  };

  const toggleCartDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <div className="relative" id="cart-container">
      <button
        id="cart-button"
        className="brutalist-border p-2 flex items-center gap-2 hover:text-kaya-accent transition-colors"
        onClick={toggleCartDropdown}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <span 
          id="cart-count" 
          className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
        >
          {cart.length}
        </span>
      </button>
      
      {isDropdownOpen && (
        <div 
          id="cart-dropdown" 
          className="absolute right-0 mt-2 w-64 bg-kaya-dark brutalist-border p-4"
        >
          <div id="cart-items" className="space-y-2 max-h-96 overflow-y-auto">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <span>{item.name}</span>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          {cart.length === 0 && (
            <p className="text-center text-gray-500">Your cart is empty</p>
          )}
          <div className="mt-4 pt-4 border-t border-gray-600">
            <p>Total: {formatPrice(cart.reduce((total, item) => total + item.price * item.quantity, 0))}</p>
            <button
              id="checkout-button"
              className="brutalist-border w-full py-2 mt-4 hover:text-kaya-accent transition-colors text-center"
              onClick={() => {
                if (cart.length === 0) {
                  alert('El carrito está vacío');
                  return;
                }
                
                // Aquí puedes agregar la lógica para procesar la compra
                const cartItems = JSON.parse(localStorage.getItem('cart') || '[]');

                if (cartItems.length > 0) {
                  window.location.href = '/carrito/checkout';
                } else {
                  alert('Tu carrito está vacío. Agrega productos antes de continuar.');
                }
              }}
            >
              Finalizar Compra
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartButton;
