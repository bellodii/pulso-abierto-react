import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { HomePage } from '../HomePage';
import { fetchCryptoPrices } from '../../services/coingeckoService';
import type { CryptoAsset } from '../../types/crypto';

vi.mock('../../services/coingeckoService', () => ({ fetchCryptoPrices: vi.fn() }));

const assets: CryptoAsset[] = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', description: '', price: 65000, change24h: 1, currency: 'usd' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', description: '', price: 3000, change24h: 2, currency: 'usd' },
  { id: 'solana', name: 'Solana', symbol: 'SOL', description: '', price: 150, change24h: -1, currency: 'usd' },
];

beforeEach(() => vi.clearAllMocks());

describe('HomePage', () => {
  it('muestra los resultados cuando la consulta finaliza correctamente', async () => {
    vi.mocked(fetchCryptoPrices).mockResolvedValue(assets);
    render(<MemoryRouter><HomePage /></MemoryRouter>);

    expect(await screen.findByText('Bitcoin')).toBeInTheDocument();
    expect(screen.getByText('Ethereum')).toBeInTheDocument();
  });

  it('muestra un error comprensible y permite reintentar', async () => {
    const user = userEvent.setup();
    vi.mocked(fetchCryptoPrices)
      .mockRejectedValueOnce(new Error('Fallo de conexión'))
      .mockResolvedValueOnce(assets);
    render(<MemoryRouter><HomePage /></MemoryRouter>);

    expect(await screen.findByText(/Fallo de conexión/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /reintentar consulta/i }));
    await waitFor(() => expect(screen.getByText('Bitcoin')).toBeInTheDocument());
    expect(fetchCryptoPrices).toHaveBeenCalledTimes(2);
  });
});
