
import {
  createContext,
  useContext,
  createSignal,
  type ParentProps,
} from 'solid-js';
import type { Currency } from '../types';

interface CurrencyContextType {
  currency: () => Currency;
  setCurrency: (c: Currency) => Currency;
  formatPrice: (usdAmount: number) => string;
  getSymbol: () => string;
}

const RATES: Record<
  Currency,
  { rate: number; symbol: string; prefix: boolean }
> = {
  USD: { rate: 1, symbol: '$', prefix: true },
  EUR: { rate: 0.92, symbol: '€', prefix: true },
  GBP: { rate: 0.79, symbol: '£', prefix: true },
  INR: { rate: 86.5, symbol: '₹', prefix: true },
};

const CurrencyContext = createContext<CurrencyContextType>();

export const CurrencyProvider = (props: ParentProps) => {
  const [currency, setCurrency] = createSignal<Currency>('USD');

  const formatPrice = (usdAmount: number): string => {
    const info = RATES[currency()];
    const converted = usdAmount * info.rate;

    if (currency() === 'INR') {
      return `₹${Math.round(converted).toLocaleString('en-IN')}`;
    }

    return `${info.symbol}${Math.round(converted).toLocaleString('en-US')}`;
  };

  const getSymbol = (): string => RATES[currency()].symbol;

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        formatPrice,
        getSymbol,
      }}
    >
      {props.children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextType => {
  const context = useContext(CurrencyContext);

  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }

  return context;
};
