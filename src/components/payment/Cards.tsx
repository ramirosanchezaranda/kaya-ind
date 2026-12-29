import React, { useState } from 'react';
import { usePaymentInputs } from 'react-payment-inputs';
import { images as defaultImages } from 'react-payment-inputs/images';

interface CardsProps {
  onCardDataChange?: (cardData: {
    cardNumber: string;
    expiryDate: string;
    cvc: string;
    cardholderName: string;
  }) => void;
  onSubmitPayment?: () => void;
  isLoading?: boolean;
}

interface ErroredInputs {
  cardNumber?: string;
  expiryDate?: string;
  cvc?: string;
}

type PaymentFieldKey = keyof ErroredInputs;

// Tipos para los eventos de react-payment-inputs
type PaymentInputChangeEvent = {
  target: {
    name: string;
    value: string;
  };
} | {
  name: string;
  value: string;
};

const Cards: React.FC<CardsProps> = ({ onCardDataChange, onSubmitPayment, isLoading = false }) => {
  const [cardData, setCardData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvc: '',
    cardholderName: ''
  });
  
  const {
    wrapperProps,
    getCardImageProps,
    getCardNumberProps,
    getExpiryDateProps,
    getCVCProps,
    meta: { erroredInputs, touchedInputs }
  } = usePaymentInputs();

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement> | PaymentInputChangeEvent) => {
    let name: string;
    let value: string;

    // Handle both direct input events and payment input events
    if ('target' in event) {
      ({ name, value } = event.target);
    } else {
      ({ name, value } = event);
    }


    const newCardData = { ...cardData, [name]: value };
    
    setCardData(newCardData);
    
    if (onCardDataChange) {
      onCardDataChange(newCardData);
    }
  };

  const validateExpiryDate = (date: string) => {
    // Limpiar la fecha de espacios y verificar formato MM/YY
    const cleanDate = date.replace(/\s+/g, '');
    if (!/^\d{2}\/\d{2}$/.test(cleanDate)) {
      return false;
    }

    const [month, year] = cleanDate.split('/');
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100; // Obtener últimos 2 dígitos del año
    const currentMonth = currentDate.getMonth() + 1; // getMonth() devuelve 0-11

    const expMonth = parseInt(month, 10);
    const expYear = parseInt(year, 10);


    // Validar mes (1-12)
    if (expMonth < 1 || expMonth > 12) {
      return false;
    }

    // Validar que la fecha no esté expirada
    if (expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) {
      return false;
    }

    return true;
  };

  const isFormValid = () => {
    // Log the current state of all fields

    const nameValid = cardData.cardholderName.trim().length >= 3;
    const numberValid = cardData.cardNumber.replace(/\s/g, '').length >= 15;
    const expiryValid = validateExpiryDate(cardData.expiryDate);
    const cvcValid = cardData.cvc.length >= 3;
    
    // Solo consideramos errores relevantes para la validación
    const relevantErrors = (Object.keys(erroredInputs) as PaymentFieldKey[]).filter(key => 
      erroredInputs[key] && ['cardNumber', 'expiryDate', 'cvc'].includes(key)
    );
    const noErrors = relevantErrors.length === 0;


    return nameValid && numberValid && expiryValid && cvcValid && noErrors;
  };

  return (
    <div className="payment-cards-container p-4 max-w-md mx-auto">
      <h3 className="text-lg font-semibold mb-4">Información de la Tarjeta</h3>

      <div className="mb-4">
        <input
          type="text"
          name="cardholderName"
          value={cardData.cardholderName}
          onChange={handleInputChange}
          placeholder="Nombre del titular de la tarjeta"
          className="w-full p-2 brutalist-border bg-kaya-dark"
          required
        />
      </div>
      
      <div {...wrapperProps} className="space-y-4">
        <div className="relative">
          <img {...getCardImageProps({ images: defaultImages })} className="absolute right-3 top-1/2 transform -translate-y-1/2 h-6" />
          <input
            {...getCardNumberProps({
              onChange: handleInputChange
            })}
            name="cardNumber"
            value={cardData.cardNumber}
            placeholder="Número de Tarjeta"
            className="w-full p-2 brutalist-border bg-kaya-dark"
          />
          {erroredInputs.cardNumber && touchedInputs.cardNumber && (
            <p className="w-full p-2 brutalist-border bg-kaya-dark">{erroredInputs.cardNumber}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <input
              {...getExpiryDateProps({
                onChange: (e: PaymentInputChangeEvent) => {
                  handleInputChange(e);
                  // Forzar el formato MM/YY
                  const value = 'target' in e ? e.target.value : e.value;
                  if (value && value.length === 2 && !value.includes('/')) {
                    const newValue = value + '/';
                    handleInputChange({
                      name: 'expiryDate',
                      value: newValue
                    });
                  }
                }
              })}
              name="expiryDate"
              value={cardData.expiryDate}
              placeholder="MM/YY"
              className="w-full p-3 brutalist-border"
            />
            {erroredInputs.expiryDate && touchedInputs.expiryDate && (
              <p className="text-red-500 text-sm mt-1">{erroredInputs.expiryDate}</p>
            )}
          </div>

          <div>
            <input
              {...getCVCProps({
                onChange: handleInputChange
              })}
              name="cvc"
              value={cardData.cvc}
              placeholder="CVC"
              className="w-full p-3 brutalist-border"
            />
            {erroredInputs.cvc && touchedInputs.cvc && (
              <p className="text-red-500 text-sm mt-1">{erroredInputs.cvc}</p>
            )}
          </div>
        </div>
      </div>

      <button
        onClick={onSubmitPayment}
        disabled={isLoading || !isFormValid()}
        className={`w-full mt-6 p-3 brutalist-border font-semibold transition-colors ${isLoading || !isFormValid()
          ? 'bg-gray-400 cursor-not-allowed'
          : 'bg-kaya-dark hover:bg-kaya-dark/90 cursor-pointer'}`}
      >
        {isLoading ? 'Procesando...' : 'Realizar Pago'}
      </button>
    </div>
  );
};

export default Cards;
