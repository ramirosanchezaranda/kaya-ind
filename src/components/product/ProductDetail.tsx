import React, { useState, useEffect } from 'react';
import Image from 'next/image';

interface ProductDetailProps {
  id: number;
  name: string;
  price: number;
  image: string;
  description?: string;
  sizes?: readonly string[];
}

interface CartItem {
  id: number;
  name: string;
  size: string;
  quantity: number;
  price: number;
}

type ShippingCosts = {
  [key: `${number}00`]: number;
  default: number;
};

const ProductDetail: React.FC<ProductDetailProps> = ({ 
  id, 
  name, 
  price, 
  image, 
  description, 
  sizes 
}) => {
  const [zoomedImage, setZoomedImage] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [shippingResult, setShippingResult] = useState<{ cost: number; time: string } | null>(null);

  useEffect(() => {
    const handleZoomKeyClose = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && zoomedImage) {
        setZoomedImage(false);
      }
    };

    if (zoomedImage) {
      document.addEventListener('keydown', handleZoomKeyClose);
    }

    return () => {
      document.removeEventListener('keydown', handleZoomKeyClose);
    };
  }, [zoomedImage]);

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size);
  };

  const calculateShipping = (postalCode: string) => {
    const costs: ShippingCosts = {
      '1000': 2500, // CABA
      '1400': 2500,
      '1600': 3000, // GBA Norte
      '1700': 3000,
      '1800': 3000, // GBA Sur
      '1900': 3000,
      default: 4500  // Resto del país
    };

    const firstDigits = `${postalCode.substring(0, 2)}00` as `${number}00`;
    return costs[firstDigits] || costs.default;
  };

  const handleCalculateShipping = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const postalCodeInput = e.currentTarget.elements.namedItem('shipping-postal-code') as HTMLInputElement;
    const postalCode = postalCodeInput.value.trim();
    
    if (postalCode.length !== 4 || !/^\d+$/.test(postalCode)) {
      alert('Por favor ingresa un código postal válido de 4 dígitos');
      return;
    }

    const shippingCost = calculateShipping(postalCode);
    setShippingResult({ cost: shippingCost, time: '3-5 días hábiles' });
  };

  const handleAddToCart = () => {
    if (sizes && !selectedSize) {
      alert('Por favor selecciona una talla');
      return;
    }

    const product: CartItem = {
      id,
      name,
      price,
      size: selectedSize as string,
      quantity: 1
    };

    const storedCart = localStorage.getItem('cart');
    const cart: CartItem[] = storedCart ? JSON.parse(storedCart) : [];

    const existingItemIndex = cart.findIndex(item => 
      item.id === product.id && item.size === product.size
    );

    if (existingItemIndex !== -1) {
      (cart as CartItem[])[existingItemIndex].quantity += 1;
    } else {
      (cart as CartItem[]).push(product);
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    window.location.href = '/checkout';
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-12" data-aos="fade-up">
        <div className="brutalist-border p-4">
          <div className="product-gallery">
            <div 
              className="image-container relative overflow-hidden cursor-zoom-in"
              onClick={() => setZoomedImage(true)}
            >
              <Image
                src={image} 
                alt={name}
                layout="responsive"
                width={500}
                height={500}
                objectFit="cover"
                className="transition-transform duration-300"
              />
              
              <div className="zoom-indicator absolute bottom-4 right-4 brutalist-border bg-white/90 px-3 py-1 text-sm">
                Click para ampliar
              </div>
            </div>

            {zoomedImage && (
              <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center">
                <div className="relative w-full h-full">
                  <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                    <Image 
                      src={image}
                      alt={name}
                      layout="responsive"
                      width={500}
                      height={500}
                      objectFit="cover"
                      className="max-w-none cursor-move transition-transform duration-200"
                    />
                  </div>
                  
                  <button 
                    onClick={() => setZoomedImage(false)}
                    className="absolute top-4 right-4 brutalist-border bg-white/10 p-2 hover:bg-white/20"
                    aria-label="Cerrar"
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl font-bold">{name}</h1>
          <p className="text-2xl font-mono text-kaya-accent">${price.toFixed(2)}</p>
          {description && <p className="font-mono">{description}</p>}
          
          {sizes && sizes.length > 0 && (
            <>
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Tallas</h3>
                <div className="flex gap-4">
                  {sizes.map(size => (
                    <button 
                      key={size}
                      className={`brutalist-border px-4 py-2 hover:text-kaya-accent size-button ${selectedSize === size ? 'bg-kaya-accent text-white' : ''}`}
                      onClick={() => handleSizeSelect(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                {selectedSize && (
                  <p className="text-kaya-accent font-mono">
                    Talla seleccionada: <span className="font-bold">{selectedSize}</span>
                  </p>
                )}

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h3 className="text-xl font-bold mb-4">Calcular Costo de Envío</h3>
                  <form onSubmit={handleCalculateShipping}>
                    <div className="flex gap-4">
                      <input 
                        type="text" 
                        name="shipping-postal-code"
                        placeholder="Ingresa tu código postal"
                        className="flex-grow px-4 py-2 brutalist-border focus:outline-none focus:border-kaya-accent"
                        maxLength={4}
                      />
                      <button 
                        type="submit"
                        className="brutalist-border px-6 py-2 hover:text-kaya-accent"
                      >
                        Calcular
                      </button>
                    </div>
                    {shippingResult && (
                      <div className="hidden mt-4">
                        <p className="font-mono">
                          Costo de envío: <span className="font-bold text-kaya-accent">{new Intl.NumberFormat('es-AR', {
                            style: 'currency',
                            currency: 'ARS'
                          }).format(shippingResult.cost)}</span>
                        </p>
                        <p className="text-sm text-gray-600">Tiempo estimado de entrega: {shippingResult.time}</p>
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </>
          )}
          
          <button 
            onClick={handleAddToCart}
            className="brutalist-border w-full py-3 mt-8 hover:text-kaya-accent transition-colors text-center text-lg"
          >
            COMPRAR AHORA
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;