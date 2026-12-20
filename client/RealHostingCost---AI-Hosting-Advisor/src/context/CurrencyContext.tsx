import React, { createContext, useContext, useState } from 'react';
import { Currency } from '../types';

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  formatPrice: (usdAmount: number) => string;
  getSymbol: () => string;
  getRate: () => number;
}

const RATES: Record<Currency, { rate: number; symbol: string; prefix: boolean }> = {
  USD: { rate: 1, symbol: '$', prefix: true },
  EUR: { rate: 0.92, symbol: '€', prefix: true },
  GBP: { rate: 0.79, symbol: '£', prefix: true },
  INR: { rate: 95.5, symbol: '₹', prefix: true },
};

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrency] = useState<Currency>('USD');

  const formatPrice = (usdAmount: number): string => {
    const info = RATES[currency];
    const converted = usdAmount * info.rate;
    if (currency === 'INR') {
      return `₹${Math.round(converted).toLocaleString('en-IN')}`;
    }
    return `${info.symbol}${Math.round(converted).toLocaleString('en-US')}`;
  };

  const getSymbol = () => RATES[currency].symbol;
  const getRate = () => RATES[currency].rate;

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice, getSymbol, getRate }}>
      {children}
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
