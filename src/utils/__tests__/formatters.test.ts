import { describe, expect, it } from 'vitest';
import { formatCryptoPrice, formatPercentageChange } from '../formatters';

describe('formatters', () => {
  it('formatea variaciones positivas y negativas con signo y dos decimales', () => {
    expect(formatPercentageChange(2.5)).toBe('+2.50%');
    expect(formatPercentageChange(0)).toBe('+0.00%');
    expect(formatPercentageChange(-1.234)).toBe('-1.23%');
  });

  it('formatea precios en la moneda indicada', () => {
    const formatted = formatCryptoPrice(65000, 'usd');
    expect(formatted).toContain('65.000');
  });
});
