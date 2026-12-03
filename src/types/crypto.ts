export type SupportedCryptoId = 'bitcoin' | 'ethereum' | 'solana';
export type SupportedCurrency = 'usd' | 'ars' | 'eur';

export interface CryptoMetadata {
  id: SupportedCryptoId;
  name: string;
  symbol: string;
  description: string;
}

// Forma cruda que devuelve CoinGecko /simple/price
export interface CoinGeckoRawResponse {
  [key: string]: {
    usd?: number;
    usd_24h_change?: number;
    ars?: number;
    ars_24h_change?: number;
    eur?: number;
    eur_24h_change?: number;
    last_updated_at?: number;
  };
}

// Modelo interno normalizado de la app
export interface CryptoAsset {
  id: SupportedCryptoId;
  name: string;
  symbol: string;
  description: string;
  price: number;
  change24h: number;
  currency: SupportedCurrency;
  lastUpdated?: string;
}

export type RequestStatus = 'idle' | 'loading' | 'success' | 'empty' | 'error';