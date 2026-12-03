import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { StatusMessage } from '../components/StatusMessage';
import {
  fetchCryptoPrices,
  isSupportedCryptoId,
  SUPPORTED_CRYPTOS,
} from '../services/coingeckoService';
import type { CryptoAsset, RequestStatus } from '../types/crypto';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { formatCryptoPrice, formatPercentageChange } from '../utils/formatters';

export function CryptoDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [asset, setAsset] = useState<CryptoAsset | null>(null);
  const [status, setStatus] = useState<RequestStatus>('loading');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [retryCount, setRetryCount] = useState<number>(0);
  const isFavorite = useFavoritesStore((state) => id ? state.favorites.includes(id as CryptoAsset['id']) : false);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  const isValidId = isSupportedCryptoId(id);

  useEffect(() => {
    if (!isValidId || !id) {
      setStatus('error');
      return;
    }

    let isMounted = true;
    setStatus('loading');

    fetchCryptoPrices('usd')
      .then((allAssets) => {
        if (!isMounted) return;
        const found = allAssets.find((item) => item.id === id) ?? null;
        if (found) {
          setAsset(found);
          setStatus('success');
        } else {
          setStatus('empty');
        }
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        setErrorMessage(
          err instanceof Error ? err.message : 'No se pudo cargar el detalle.'
        );
        setStatus('error');
      });

    return () => {
      isMounted = false;
    };
  }, [id, isValidId, retryCount]);

  if (!isValidId) {
    return (
      <div className="page-container">
        <section className="status-box status-error" role="alert">
          <h2>Criptomoneda no admitida</h2>
          <p>
            El identificador <strong>"{id}"</strong> no corresponde a ninguno de los activos
            soportados por Pulso Abierto (Bitcoin, Ethereum o Solana).
          </p>
          <Link to="/" className="btn-primary">
            ← Volver al listado principal
          </Link>
        </section>
      </div>
    );
  }

  const meta = SUPPORTED_CRYPTOS[id];

  return (
    <div className="page-container">
      <nav aria-label="Navegación secundaria" className="breadcrumb">
        <Link to="/">← Volver a cotizaciones</Link>
      </nav>

      {status !== 'success' ? (
        <StatusMessage
          status={status}
          errorMessage={errorMessage}
          onRetry={() => setRetryCount((prev) => prev + 1)}
        />
      ) : (
        asset && (
          <article className="detail-card">
            <header>
              <h2>
                {meta.name} ({meta.symbol})
              </h2>
            </header>
            <p className="detail-description">{meta.description}</p>
            <button
              type="button"
              className="btn-pin"
              aria-pressed={isFavorite}
              onClick={() => toggleFavorite(meta.id)}
            >
              {isFavorite ? '★ Quitar de favoritos' : '☆ Agregar a favoritos'}
            </button>

            <dl className="detail-metrics">
              <div>
                <dt>Precio actual (USD)</dt>
                <dd>{formatCryptoPrice(asset.price, 'usd')}</dd>
              </div>
              <div>
                <dt>Variación últimas 24h</dt>
                <dd className={asset.change24h >= 0 ? 'positive' : 'negative'}>
                  {formatPercentageChange(asset.change24h)}
                </dd>
              </div>
              <div>
                <dt>Última actualización</dt>
                <dd>{asset.lastUpdated ?? 'No informada'}</dd>
              </div>
            </dl>
          </article>
        )
      )}
    </div>
  );
}
