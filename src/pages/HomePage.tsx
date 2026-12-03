import { useEffect, useRef, useState } from 'react';
import { CryptoList } from '../components/CryptoList';
import { SearchForm } from '../components/SearchForm';
import { StatusMessage } from '../components/StatusMessage';
import { fetchCryptoPrices } from '../services/coingeckoService';
import type {
  CryptoAsset,
  RequestStatus,
  SupportedCurrency,
} from '../types/crypto';

export function HomePage() {
  const [cryptos, setCryptos] = useState<CryptoAsset[]>([]);
  const [status, setStatus] = useState<RequestStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currency, setCurrency] = useState<SupportedCurrency>('usd');
  const [reloadTrigger, setReloadTrigger] = useState<number>(0);

  const latestRequestId = useRef<number>(0);

  useEffect(() => {
    const currentRequestId = ++latestRequestId.current;
    setStatus('loading');
    setErrorMessage('');

    fetchCryptoPrices(currency)
      .then((data) => {
        if (currentRequestId !== latestRequestId.current) return;
        setCryptos(data);
        setStatus(data.length > 0 ? 'success' : 'empty');
      })
      .catch((err: unknown) => {
        if (currentRequestId !== latestRequestId.current) return;
        setErrorMessage(
          err instanceof Error ? err.message : 'Error inesperado al conectar con CoinGecko.'
        );
        setStatus('error');
      });
  }, [currency, reloadTrigger]);

  const visibleCryptos = cryptos.filter((item) => {
    if (!searchQuery) return true;
    const normalized = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(normalized) ||
      item.symbol.toLowerCase().includes(normalized)
    );
  });

  const effectiveStatus: RequestStatus =
    status === 'success' && visibleCryptos.length === 0 ? 'empty' : status;

  const handleApplyFilter = (newQuery: string, newCurrency: SupportedCurrency) => {
    setSearchQuery(newQuery);
    setCurrency(newCurrency);
  };

  const handleRetry = () => {
    setReloadTrigger((prev) => prev + 1);
  };

  return (
    <div className="page-container">
      <section className="intro-section">
        <h2>Cotizaciones en Tiempo Real</h2>
        <p>Consultá el valor actualizado de Bitcoin, Ethereum y Solana.</p>
      </section>

      <SearchForm
        initialQuery={searchQuery}
        initialCurrency={currency}
        onApplyFilter={handleApplyFilter}
      />

      <StatusMessage
        status={effectiveStatus}
        errorMessage={errorMessage}
        onRetry={handleRetry}
      />

      {effectiveStatus === 'success' && (
        <CryptoList items={visibleCryptos} />
      )}
    </div>
  );
}
