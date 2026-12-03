import type { CryptoAsset } from '../types/crypto';
import { CryptoCard } from './CryptoCard';

interface CryptoListProps {
  items: CryptoAsset[];
}

export function CryptoList({ items }: CryptoListProps) {
  if (items.length === 0) return null;

  return (
    <section aria-label="Listado de criptomonedas">
      <p className="results-summary">
        Mostrando <strong>{items.length}</strong>{' '}
        {items.length === 1 ? 'resultado' : 'resultados'}
      </p>
      <div className="crypto-grid">
        {items.map((crypto) => (
          <CryptoCard key={crypto.id} crypto={crypto} />
        ))}
      </div>
    </section>
  );
}
