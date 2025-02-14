import React, { useState, useEffect } from 'react';
import MercadoPagoButton from './MercadoPagoButton';

interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  route: string;
}

interface CartItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
}

const paymentMethods: PaymentMethod[] = [
  { 
    id: 'card', 
    name: 'Tarjeta de Crédito/Débito', 
    icon: '💳', 
    route: '/galeria/pago/card-credit' 
  },
  { 
    id: 'transfer', 
    name: 'Transferencia Bancaria', 
    icon: '🏦', 
    route: '/galeria/pago/informacion-pago' 
  },
  { 
    id: 'mercadopago', 
    name: 'Mercado Pago', 
    icon: '📲', 
    route: '/galeria/pago/mercado-pago' 
  },
];

const PaymentMethodComponent = () => {
  const [cartTotal, setCartTotal] = useState<number>(15000);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'cuadro-abstracto',
      title: 'Cuadro Abstracto Premium',
      price: 15000,
      quantity: 1
    }
  ]);

  useEffect(() => {
    // Safely check localStorage only on client-side
    if (typeof window !== 'undefined') {
      const storedTotal = localStorage.getItem('cartTotal');
      if (storedTotal) {
        setCartTotal(parseFloat(storedTotal));
      }
      const storedCart = localStorage.getItem('cart');
      if (storedCart) {
        try {
          const parsedItems: CartItem[] = JSON.parse(storedCart);
          setCartItems(parsedItems);
        } catch (error) {
          console.error('Error parsing cart items:', error);
        }
      }
    }
  }, []);

  const handlePaymentSuccess = () => {
    console.log('Pago exitoso');
    // Agregar lógica adicional si es necesario
  };

  return (
    <div className="max-w-2xl mx-auto p-6 brutalist-border bg-kaya-dark/50">
      <h2 className="text-2xl font-bold mb-6">Método de Pago</h2>
      
      <div className="space-y-4">
        {paymentMethods.map((method) => (
          <div key={method.id}>
            {method.id === 'mercadopago' ? (
              <div>
                <MercadoPagoButton 
                  total={cartTotal}
                  items={cartItems}
                  onPaymentSuccess={handlePaymentSuccess}
                />
              </div>
            ) : (
              <a 
                href={`${method.route}?method=${method.id}`}
                className="w-full brutalist-border p-4 flex items-center space-x-4 hover:text-kaya-accent block text-inherit no-underline"
              >
                <span className="text-2xl">{method.icon}</span>
                <span className="text-2xl">{method.name}</span>
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentMethodComponent;