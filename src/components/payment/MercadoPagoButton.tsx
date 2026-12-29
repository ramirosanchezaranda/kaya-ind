import React, { useState } from 'react';

interface CartItem {
  id: number;
  name: string;
  quantity: number;
  size?: string;
}

const WHATSAPP = '5491138229376';

const orderMessage = (cart: CartItem[]) =>
  ['Hola, quiero hacer este pedido:']
    .concat(cart.map(({ name, size, quantity }) => `- ${quantity} x ${name}${size ? `, talle ${size}` : ''}`))
    .join('\n');

const MercadoPagoButton: React.FC<{ cart: CartItem[]; total: number }> = ({ cart, total }) => {
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  // La tarjeta se carga en Mercado Pago: este sitio nunca ve sus datos.
  const handlePayment = async () => {
    setLoading(true);
    setFailed(false);
    try {
      const response = await fetch('/api/mercadopago', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart.map(({ id, size, quantity }) => ({ id, size, quantity })) }),
      });
      const { init_point } = await response.json();
      if (!response.ok || !init_point) throw new Error('No se pudo iniciar el pago');
      localStorage.setItem('kaya_payment_amount', total.toFixed(2));
      window.location.href = init_point;
    } catch {
      setFailed(true);
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <button
        onClick={handlePayment}
        disabled={loading || cart.length === 0}
        className="w-full brutalist-border p-4 text-xl font-bold hover:text-kaya-accent disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Abriendo Mercado Pago...' : 'Pagar con Mercado Pago'}
      </button>
      <p className="font-mono text-sm">
        Podés usar tarjeta, efectivo o saldo. Los datos se cargan en el sitio de Mercado Pago.
      </p>
      {failed && (
        <div role="alert" className="brutalist-border p-4 space-y-3">
          <p>No pudimos abrir Mercado Pago. No se hizo ningún cobro. Podés coordinar la compra por WhatsApp.</p>
          <a
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(orderMessage(cart))}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block brutalist-border px-4 py-3 hover:text-kaya-accent"
          >
            Enviar el pedido por WhatsApp
          </a>
        </div>
      )}
    </div>
  );
};

export default MercadoPagoButton;
