import type { SupportedCurrency } from '../types/crypto';

export function formatCryptoPrice(price: number, currency: SupportedCurrency): string {
  return price.toLocaleString('es-AR', {
    style: 'currency',
    currency: currency.toUpperCase(),
  });
}

export function formatPercentageChange(change24h: number): string {
  const prefix = change24h >= 0 ? '+' : '';
  return `${prefix}${change24h.toFixed(2)}%`;
}
