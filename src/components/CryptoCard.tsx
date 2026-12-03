import { Link } from 'react-router-dom';
import { useFavoritesStore } from '../store/useFavoritesStore';
import type { CryptoAsset } from '../types/crypto';
import { formatCryptoPrice, formatPercentageChange } from '../utils/formatters';

interface CryptoCardProps {
  crypto: CryptoAsset;
}

export function CryptoCard({ crypto }: CryptoCardProps) {
  const isFavorite = useFavoritesStore((state) => state.favorites.includes(crypto.id));
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const isPositive = crypto.change24h >= 0;

  return (
    <article className={`crypto-card ${isFavorite ? 'crypto-card--pinned' : ''}`}>
      <header className="crypto-card__header">
        <div>
          <h3>
            {crypto.name} <span className="crypto-symbol">({crypto.symbol})</span>
          </h3>
        </div>
        <button
          type="button"
          className="btn-pin"
          onClick={() => toggleFavorite(crypto.id)}
          aria-pressed={isFavorite}
          aria-label={`${isFavorite ? 'Quitar de' : 'Agregar a'} favoritos: ${crypto.name}`}
        >
          {isFavorite ? '★ Favorito' : '☆ Agregar a favoritos'}
        </button>
      </header>

      <p className="crypto-price">
        {formatCryptoPrice(crypto.price, crypto.currency)}
      </p>

      <p className={`crypto-change ${isPositive ? 'positive' : 'negative'}`}>
        Variación 24h: {formatPercentageChange(crypto.change24h)}
      </p>

      <p className="crypto-updated">
        Actualizado: {crypto.lastUpdated ?? 'Sin horario disponible'}
      </p>

      <footer className="crypto-card__footer">
        <Link to={`/criptomonedas/${crypto.id}`} className="btn-link">
          Ver detalle completo →
        </Link>
      </footer>
    </article>
  );
}
