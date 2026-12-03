import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { CryptoDetailPage } from './pages/CryptoDetailPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <header className="app-header">
          <div className="header-content">
            <h1>
              <Link to="/">Pulso Abierto</Link>
            </h1>
            <p className="tagline">Monitor de Criptomonedas · React + TypeScript</p>
          </div>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/criptomonedas/:id" element={<CryptoDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <p>Pulso Abierto © 2026 — Datos provistos por la API pública de CoinGecko.</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;