import React, { useState } from 'react';
import { formatPrice } from '../../data/products';

interface CartItem {
  id: number;
  name: string;
  quantity: number;
  size?: string;
}

const PAYMENT_LINK = 'https://link.mercadopago.com.ar/rsa';
const WHATSAPP = '5491138229376';

const orderMessage = (cart: CartItem[], total: number) =>
  [
    'Hola, quiero hacer este pedido:',
    ...cart.map(({ name, size, quantity }) => `- ${quantity} x ${name}${size ? `, talle ${size}` : ''}`),
    `Total: ${formatPrice(total)}`,
    'Adjunto el comprobante de Mercado Pago.',
  ].join('\n');

const button = 'block w-full brutalist-border p-4 text-center text-lg font-bold hover:text-kaya-accent';

// El link de pago es de monto libre: Mercado Pago no recibe el total ni avisa
// cuando se paga. Por eso se muestra el importe y el pedido va por WhatsApp.
const Payment: React.FC<{ cart: CartItem[]; total: number }> = ({ cart, total }) => {
  const [copied, setCopied] = useState(false);

  if (cart.length === 0) return null;

  const copyTotal = async () => {
    try {
      await navigator.clipboard.writeText(String(total));
      setCopied(true);
    } catch {
      setCopied(false); // El importe sigue a la vista para escribirlo
    }
  };

  return (
    <ol className="space-y-6">
      <li className="space-y-3">
        <h2 className="text-xl font-bold">1. Pagá {formatPrice(total)}</h2>
        <p>Mercado Pago te va a pedir el importe. Escribí {formatPrice(total)}. Ahí elegís el medio de pago.</p>
        <button type="button" onClick={copyTotal} className="brutalist-border px-4 py-3 hover:text-kaya-accent">
          <span aria-live="polite">{copied ? 'Importe copiado' : 'Copiar importe'}</span>
        </button>
        <a href={PAYMENT_LINK} target="_blank" rel="noopener noreferrer" className={button}>
          Pagar con Mercado Pago
        </a>
      </li>
      <li className="space-y-3">
        <h2 className="text-xl font-bold">2. Mandanos el pedido</h2>
        <p>Envianos el pedido por WhatsApp con el comprobante de pago. Con eso lo confirmamos.</p>
        <a
          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(orderMessage(cart, total))}`}
          target="_blank"
          rel="noopener noreferrer"
          className={button}
        >
          Enviar el pedido por WhatsApp
        </a>
      </li>
    </ol>
  );
};

export default Payment;
