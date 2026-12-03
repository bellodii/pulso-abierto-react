import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { CryptoCard } from '../CryptoCard';
import { useFavoritesStore } from '../../store/useFavoritesStore';
import type { CryptoAsset } from '../../types/crypto';

const bitcoin: CryptoAsset = {
  id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', description: 'Criptomoneda',
  price: 65000, change24h: 1.5, currency: 'usd', lastUpdated: '12:00',
};

beforeEach(() => {
  useFavoritesStore.setState({ favorites: [], toggleFavorite: useFavoritesStore.getState().toggleFavorite });
  localStorage.clear();
});

describe('CryptoCard', () => {
  it('permite agregar y quitar una criptomoneda de favoritos', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><CryptoCard crypto={bitcoin} /></MemoryRouter>);

    const addButton = screen.getByRole('button', { name: /agregar a favoritos: bitcoin/i });
    await user.click(addButton);
    expect(screen.getByRole('button', { name: /quitar de favoritos: bitcoin/i })).toHaveAttribute('aria-pressed', 'true');
    expect(localStorage.getItem('pulso-abierto-favorites')).toContain('bitcoin');

    await user.click(screen.getByRole('button', { name: /quitar de favoritos: bitcoin/i }));
    expect(screen.getByRole('button', { name: /agregar a favoritos: bitcoin/i })).toHaveAttribute('aria-pressed', 'false');
  });
});
