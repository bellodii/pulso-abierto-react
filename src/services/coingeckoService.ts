import type {
  CoinGeckoRawResponse,
  CryptoAsset,
  CryptoMetadata,
  SupportedCryptoId,
  SupportedCurrency,
} from '../types/crypto';

export const SUPPORTED_CRYPTOS: Record<SupportedCryptoId, CryptoMetadata> = {
  bitcoin: {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    description: 'Primera criptomoneda descentralizada y reserva de valor digital líder del mercado.',
  },
  ethereum: {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    description: 'Plataforma descentralizada líder para contratos inteligentes y aplicaciones Web3.',
  },
  solana: {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    description: 'Blockchain de alto rendimiento optimizada para transacciones rápidas y bajas comisiones.',
  },
};

export const SUPPORTED_IDS: SupportedCryptoId[] = ['bitcoin', 'ethereum', 'solana'];

export function isSupportedCryptoId(id: string | undefined): id is SupportedCryptoId {
  return Boolean(id && SUPPORTED_IDS.includes(id as SupportedCryptoId));
}

const API_BASE_URL = 'https://api.coingecko.com/api/v3/simple/price';

export async function fetchCryptoPrices(
  currency: SupportedCurrency
): Promise<CryptoAsset[]> {
  const idsParam = SUPPORTED_IDS.join(',');
  const url = `${API_BASE_URL}?ids=${idsParam}&vs_currencies=${currency}&include_24hr_change=true&include_last_updated_at=true`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status}: No se pudo obtener la cotización.`);
  }

  const rawData = (await response.json()) as CoinGeckoRawResponse;

  return SUPPORTED_IDS.flatMap((id) => {
    const meta = SUPPORTED_CRYPTOS[id];
    const entry = rawData[id];
    if (!entry) return [];

    const price = entry[currency] ?? 0;
    const changeKey = `${currency}_24h_change` as keyof typeof entry;
    const change24h = typeof entry[changeKey] === 'number' ? (entry[changeKey] as number) : 0;

    const lastUpdated = entry.last_updated_at
      ? new Date(entry.last_updated_at * 1000).toLocaleTimeString('es-AR', {
          hour: '2-digit',
          minute: '2-digit',
        })
      : undefined;

    return [{
      id: meta.id,
      name: meta.name,
      symbol: meta.symbol,
      description: meta.description,
      price,
      change24h,
      currency,
      lastUpdated,
    }];
  });
}
