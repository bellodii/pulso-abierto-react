import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="page-container">
      <section className="status-box">
        <h2>404 - Página no encontrada</h2>
        <p>La dirección a la que intentaste acceder no existe dentro de Pulso Abierto.</p>
        <Link to="/" className="btn-primary">
          Ir al inicio
        </Link>
      </section>
    </div>
  );
}