import type { NextApiRequest, NextApiResponse } from 'next';
import { MercadoPagoConfig, Preference } from 'mercadopago';
import { products } from '../../data/products';

const MAX_QUANTITY = 50;

// Del navegador se aceptan producto, talle y cantidad. El nombre y el precio salen
// del catálogo: si vinieran en el pedido, cualquiera podría pagar menos.
function readItems(body: unknown) {
  const items = (body as { items?: unknown } | null)?.items;
  if (!Array.isArray(items) || items.length === 0) return null;

  const lines = [];
  for (const item of items) {
    const product = products.find(({ id }) => id === item?.id);
    const { size, quantity } = item ?? {};
    if (!product || !product.sizes.includes(size)) return null;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) return null;
    lines.push({
      id: `${product.id}-${size}`,
      title: `${product.name}, talle ${size}`,
      unit_price: product.price,
      quantity,
      currency_id: 'ARS',
    });
  }
  return lines;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const items = readItems(req.body);
  if (!items) return res.status(400).json({ error: 'El pedido no es válido' });

  const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://kaya-ind.vercel.app';
  if (!accessToken) {
    console.error('Falta MERCADOPAGO_ACCESS_TOKEN');
    return res.status(503).json({ error: 'El pago en línea no está disponible' });
  }

  try {
    const client = new MercadoPagoConfig({ accessToken, options: { timeout: 10000 } });
    const preference = await new Preference(client).create({
      body: {
        items,
        back_urls: {
          success: `${appUrl}/galeria/pago/confirmacion`,
          failure: `${appUrl}/carrito/failure`,
          pending: `${appUrl}/carrito/pending`,
        },
        auto_return: 'approved',
      },
    });
    return res.status(200).json({ init_point: preference.init_point });
  } catch (error) {
    console.error('Mercado Pago no creó el pago:', error);
    return res.status(502).json({ error: 'No se pudo iniciar el pago' });
  }
}
