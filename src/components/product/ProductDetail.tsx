import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { formatPrice } from '../../data/products';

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
  // Normalize image path
  const normalizedImagePath = image.startsWith('/products/') 
    ? image.replace('/products/', '') 
    : image.startsWith('/') 
      ? image.replace(/^\//, '') 
      : image;

  console.log('Product Details:', { id, name, price, image, description, sizes });
  console.log('Normalized Image Path:', normalizedImagePath);

  const [zoomedImage, setZoomedImage] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [shippingResult, setShippingResult] = useState<{ cost: number; time: string } | null>(null);
  const [zoomScale, setZoomScale] = useState(1);
  const [translateX, setTranslateX] = useState(0);
  const [translateY, setTranslateY] = useState(0);
  const [startX, setStartX] = useState(0);
  const [startY, setStartY] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const imageRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current || !isZoomed) return;

    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setZoomPosition({ x, y });
  }, [isZoomed]);

  const toggleZoom = useCallback(() => {
    setIsZoomed(prev => !prev);
  }, []);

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

    // Navigate to payment method page
    window.location.href = '/carrito/checkout';
  };

  return (
    <div className="max-w-6xl mx-auto p-6 mt-24">
      <div className="grid md:grid-cols-2 gap-12" data-aos="fade-up">
        <div className="brutalist-border p-4">
          <div className="product-gallery">
            <div 
              ref={imageRef}
              className="image-container relative overflow-hidden cursor-zoom-in"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
              onClick={toggleZoom}
            >
              <div 
                className="relative w-full h-96 md:h-[500px] lg:h-[600px]"
                style={{
                  transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                  transform: isZoomed ? 'scale(2)' : 'scale(1)',
                }}
              >
                <Image 
                  src={`/products/${normalizedImagePath}`} 
                  alt={name} 
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                  onError={(e) => {
                    console.error('Image Load Error:', {
                      src: (e.target as HTMLImageElement).src,
                      alt: (e.target as HTMLImageElement).alt,
                      originalImage: image,
                      normalizedPath: normalizedImagePath
                    });
                    // Fallback image
                    (e.target as HTMLImageElement).src = '/images/placeholder.png';
                  }}
                />
              </div>
              
              {isZoomed && (
                <div className="absolute bottom-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-xs">
                  Zoom activado
                </div>
              )}
            </div>

            {zoomedImage && (
              <div 
                className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
                onClick={(e) => {
                  // Close zoom if clicking outside the image
                  if (e.target === e.currentTarget) {
                    setZoomedImage(false);
                  }
                }}
              >
                <div className="relative w-full h-full max-w-[90%] max-h-[90%] flex items-center justify-center">
                  <div 
                    className="relative overflow-hidden"
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      maxWidth: '1000px', 
                      maxHeight: '1000px' 
                    }}
                  >
                    <div 
                      className="absolute inset-0 flex items-center justify-center"
                      style={{
                        transform: `scale(${zoomScale}) translate(${translateX}px, ${translateY}px)`,
                        transition: 'transform 0.2s ease',
                        cursor: 'move'
                      }}
                      onWheel={(e) => {
                        // Pinch-to-zoom with mouse wheel
                        e.preventDefault();
                        const delta = e.deltaY > 0 ? -0.1 : 0.1;
                        setZoomScale(prevScale => Math.max(1, Math.min(prevScale + delta, 3)));
                      }}
                      onMouseMove={(e) => {
                        // Drag-to-move when zoomed
                        if (zoomScale > 1) {
                          const rect = e.currentTarget.getBoundingClientRect();
                          const x = e.clientX - rect.left;
                          const y = e.clientY - rect.top;
                          setTranslateX(prevX => prevX + (x - startX));
                          setTranslateY(prevY => prevY + (y - startY));
                          setStartX(x);
                          setStartY(y);
                        }
                      }}
                      onMouseDown={(e) => {
                        // Start drag tracking
                        if (zoomScale > 1) {
                          const rect = e.currentTarget.getBoundingClientRect();
                          const x = e.clientX - rect.left;
                          const y = e.clientY - rect.top;
                          setStartX(x);
                          setStartY(y);
                        }
                      }}
                    >
                      <Image 
                        src={`/products/${normalizedImagePath}`}
                        alt={name}
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-contain"
                        onError={(e) => {
                          console.error('Zoomed Image Load Error:', {
                            src: (e.target as HTMLImageElement).src,
                            alt: (e.target as HTMLImageElement).alt,
                            originalImage: image,
                            normalizedPath: normalizedImagePath
                          });
                          // Fallback image
                          (e.target as HTMLImageElement).src = '/images/placeholder.png';
                        }}
                      />
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => setZoomedImage(false)}
                    className="absolute top-4 right-4 brutalist-border bg-white/10 p-2 hover:bg-white/20 z-50"
                    aria-label="Cerrar"
                  >
                    Cerrar
                  </button>
                  
                  {zoomScale > 1 && (
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/90 brutalist-border px-4 py-2 text-sm">
                      Usa la rueda del ratón para hacer zoom
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl font-bold">{name}</h1>
          <p className="text-2xl font-mono text-kaya-accent">{formatPrice(price)}</p>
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