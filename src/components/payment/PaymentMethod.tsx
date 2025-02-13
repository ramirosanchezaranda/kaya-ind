import MercadoPagoButton from './MercadoPagoButton';
import PaymentInfo from './PaymentInfo';

interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
}

const paymentMethods: PaymentMethod[] = [
  { id: 'card', name: 'Tarjeta de Crédito/Débito', icon: '💳' },
  { id: 'transfer', name: 'Transferencia Bancaria', icon: '🏦' },
  { id: 'mercadopago', name: 'Mercado Pago', icon: '📲' },
];

const PaymentMethodComponent = () => (
  <div className="max-w-2xl mx-auto p-6 brutalist-border bg-kaya-dark/50">
    <h2 className="text-2xl font-bold mb-6">Método de Pago</h2>
    
    <div className="space-y-4">
      {paymentMethods.map((method) => (
        <div key={method.id}>
          {method.id === 'mercadopago' ? (
            <div>
              <MercadoPagoButton 
                client:visible
                title="Cuadro Abstracto Premium" 
                price={15000}
                quantity={1}
              />
            </div>
          ) : (
            <a 
              href={`/galeria/pago/${
                method.id === 'card' 
                  ? 'card-credit' 
                  : method.id === 'transfer' 
                    ? 'informacion-pago' 
                    : 'metodo-pago'
              }?method=${method.id}`}
              className="w-full brutalist-border p-4 flex items-center space-x-4 hover:text-kaya-accent block text-inherit no-underline"
            >
              <span className="text-2xl">{method.icon}</span>
              <span className="font-mono">{method.name}</span>
            </a>
          )}
        </div>
      ))}
    </div>
  </div>
);

export default PaymentMethodComponent;