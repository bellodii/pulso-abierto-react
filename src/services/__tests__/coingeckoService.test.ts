import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchCryptoPrices } from '../coingeckoService';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('fetchCryptoPrices', () => {
  it('procesa una respuesta HTTP exitosa y devuelve datos normalizados', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        bitcoin: { usd: 65000, usd_24h_change: 2.5, last_updated_at: 1700000000 },
        ethereum: { usd: 3000, usd_24h_change: -1.2 },
        solana: { usd: 150, usd_24h_change: 0.8 },
      }),
    });
    vi.stubGlobal('fetch', mockFetch);

    const result = await fetchCryptoPrices('usd');

    expect(mockFetch).toHaveBeenCalledOnce();
    expect(result).toHaveLength(3);
    expect(result[0]).toMatchObject({ id: 'bitcoin', name: 'Bitcoin', price: 65000, change24h: 2.5 });
  });

  it('devuelve una colección vacía cuando la API no trae criptomonedas', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({}) }));

    await expect(fetchCryptoPrices('usd')).resolves.toEqual([]);
  });

  it('lanza un error cuando la respuesta HTTP no es exitosa', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 503 }));

    await expect(fetchCryptoPrices('usd')).rejects.toThrow('Error HTTP 503');
  });
});
