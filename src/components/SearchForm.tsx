import { useState, type FormEvent } from 'react';
import { searchFormSchema } from '../schemas/searchSchema';
import type { SupportedCurrency } from '../types/crypto';

interface SearchFormProps {
  initialQuery: string;
  initialCurrency: SupportedCurrency;
  onApplyFilter: (query: string, currency: SupportedCurrency) => void;
}

export function SearchForm({
  initialQuery,
  initialCurrency,
  onApplyFilter,
}: SearchFormProps) {
  const [query, setQuery] = useState<string>(initialQuery);
  const [currency, setCurrency] = useState<SupportedCurrency>(initialCurrency);
  const [errors, setErrors] = useState<{ query?: string; currency?: string }>({});

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validation = searchFormSchema.safeParse({ query, currency });

    if (!validation.success) {
      const fieldErrors = validation.error.flatten().fieldErrors;
      setErrors({
        query: fieldErrors.query?.[0],
        currency: fieldErrors.currency?.[0],
      });
      return;
    }

    setErrors({});
    onApplyFilter(validation.data.query, validation.data.currency);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="crypto-search">Buscar criptomoneda</label>
        <input
          id="crypto-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ej: Bitcoin, ETH, Solana..."
          aria-describedby={errors.query ? 'query-error' : 'query-help'}
          aria-invalid={Boolean(errors.query)}
        />
        <small id="query-help" className="help-text">
          Filtrá por nombre o símbolo (mínimo 2 caracteres).
        </small>
        {errors.query && (
          <p id="query-error" className="error-text" role="alert">
            ⚠️ {errors.query}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="currency-select">Moneda de referencia</label>
        <select
          id="currency-select"
          value={currency}
          onChange={(e) => setCurrency(e.target.value as SupportedCurrency)}
          aria-describedby={errors.currency ? 'currency-error' : undefined}
          aria-invalid={Boolean(errors.currency)}
        >
          <option value="usd">Dólar Estadounidense (USD)</option>
          <option value="ars">Peso Argentino (ARS)</option>
          <option value="eur">Euro (EUR)</option>
        </select>
        {errors.currency && (
          <p id="currency-error" className="error-text" role="alert">
            ⚠️ {errors.currency}
          </p>
        )}
      </div>

      <button type="submit" className="btn-primary">
        Consultar y filtrar
      </button>
    </form>
  );
}