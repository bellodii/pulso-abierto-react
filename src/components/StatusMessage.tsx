import type { RequestStatus } from '../types/crypto';

interface StatusMessageProps {
  status: RequestStatus;
  errorMessage?: string;
  onRetry?: () => void;
}

export function StatusMessage({
  status,
  errorMessage,
  onRetry,
}: StatusMessageProps) {
  if (status === 'success') return null;

  return (
    <section className="status-box" aria-live="polite">
      {status === 'idle' && (
        <p>Configurá tu filtro o presioná consultar para actualizar las cotizaciones.</p>
      )}

      {status === 'loading' && (
        <p className="status-loading">⏳ Cargando cotizaciones en tiempo real desde CoinGecko...</p>
      )}

      {status === 'empty' && (
        <p className="status-empty">
          🔍 No se encontraron criptomonedas que coincidan con el criterio ingresado.
        </p>
      )}

      {status === 'error' && (
        <div className="status-error" role="alert">
          <p>❌ {errorMessage || 'Ocurrió un error al consultar la API.'}</p>
          {onRetry && (
            <button type="button" className="btn-retry" onClick={onRetry}>
              Reintentar consulta
            </button>
          )}
        </div>
      )}
    </section>
  );
}