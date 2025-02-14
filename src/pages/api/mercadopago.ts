import type { NextApiRequest, NextApiResponse } from 'next';
import { MercadoPagoConfig, Preference } from 'mercadopago';

// Define interfaces for type safety
interface MercadoPagoRequestBody {
  title: string;
  price: number;
  quantity?: number;
  id?: string;
}

export default async function handler(
  req: NextApiRequest, 
  res: NextApiResponse
) {
  console.log('===== INICIO LLAMADA API =====');
  
  try {
    // 1. Obtener Access Token
    const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN;
    if (!accessToken) {
      throw new Error("❌ Faltan credenciales de Mercado Pago");
    }

    // 2. Verificar método de solicitud
    if (req.method !== 'POST') {
      return res.status(405).json({ 
        error: 'Método no permitido',
        ayuda: 'Utiliza POST para crear preferencia de pago'
      });
    }

    // 3. Parsear y validar datos
    const { 
      title, 
      price, 
      quantity = 1, 
      id = `item-${Date.now()}` 
    }: MercadoPagoRequestBody = req.body;
    
    if (!title || typeof price !== 'number') {
      throw new Error("⚠️ Datos inválidos: título y precio requeridos");
    }

    // 4. Configurar cliente MP
    const client = new MercadoPagoConfig({
      accessToken: accessToken,
      options: { timeout: 10000 }
    });

    // 5. Crear preferencia de pago
    const preference = new Preference(client);
    const result = await preference.create({
      body: {
        items: [{
          id: id,
          title: title.substring(0, 255),
          unit_price: Number(price),
          quantity: Number(quantity),
          currency_id: 'ARS',
        }],
        back_urls: {
          success: `${process.env.NEXT_PUBLIC_APP_URL}/success`,
          failure: `${process.env.NEXT_PUBLIC_APP_URL}/failure`,
          pending: `${process.env.NEXT_PUBLIC_APP_URL}/pending`
        },
        auto_return: "approved",
        binary_mode: true
      }
    });

    console.log('✅ Pago creado:', result.id);
    
    // 6. Respuesta exitosa
    return res.status(200).json({ 
      init_point: result.init_point 
    });

  } catch (error) {
    // 7. Manejo de errores detallado
    console.error('🔥 Error crítico:', error);
    
    return res.status(500).json({ 
      error: 'Error en procesamiento de pago',
      details: error instanceof Error ? error.message : 'Error desconocido',
      ayuda: "Verifica tus credenciales y datos de pago"
    });
  } finally {
    console.log('===== FIN LLAMADA API =====\n');
  }
}