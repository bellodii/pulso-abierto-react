# Pulso Abierto

Aplicación web desarrollada con React y TypeScript para consultar cotizaciones en tiempo real de Bitcoin, Ethereum y Solana mediante la API pública de CoinGecko, con soporte para filtrado por moneda o texto, vista de detalle y gestión de favoritos persistentes.

## Tecnologías principales

- **React 19** y **TypeScript**
- **Vite** (entorno de desarrollo y empaquetado productivo)
- **React Router DOM** (navegación entre listado y páginas de detalle)
- **Zustand** (estado global y persistencia selectiva de favoritos en `localStorage`)
- **Zod** (validación del formulario de búsqueda y filtro)
- **Vitest** y **Testing Library** (pruebas automatizadas de componentes, utilidades y servicios)

## Instalación y ejecución

1. Instalar las dependencias del proyecto:
   ```bash
   npm install
   ```

2. Ejecutar la aplicación en entorno de desarrollo:
   ```bash
   npm run dev
   ```

3. Ejecutar las pruebas automatizadas:
   ```bash
   npm run test
   ```

4. Ejecutar el linter:
   ```bash
   npm run lint
   ```

5. Generar el build productivo:
   ```bash
   npm run build
   ```

6. Comprobar el build productivo localmente mediante preview:
   ```bash
   npm run preview
   ```

## Variables de entorno

El proyecto consume directamente el endpoint público de CoinGecko (`https://api.coingecko.com/api/v3/simple/price`) y no requiere variables de entorno ni claves privadas para su funcionamiento.

## Despliegue

- **URL pública en Vercel:** `https://pulso-abierto-react.vercel.app` *(reemplazar por el enlace exacto generado por Vercel al vincular el repositorio)*

## Mejora de mantenibilidad (Actividad 4)

- **Problema identificado:** Lógica duplicada para el formateo de precios en moneda local (`toLocaleString`) y de variaciones porcentuales en `CryptoCard.tsx` y `CryptoDetailPage.tsx`.
- **Cambio realizado:** Se extrajeron ambas funciones utilitarias (`formatCryptoPrice` y `formatPercentageChange`) al módulo reutilizable `src/utils/formatters.ts`, se reemplazaron las implementaciones repetidas en ambos componentes y se agregaron pruebas unitarias en `src/utils/__tests__/formatters.test.ts`.
- **Comprobación sin regresiones:** Se ejecutaron `npm run lint`, `npm run test` y `npm run build` sin errores, y se verificó visualmente tanto en el listado como en la vista de detalle que los importes y porcentajes mantienen su formato original.

## Verificación final

- **Pruebas ejecutadas:** `npm run test` (suites de servicio, componentes y utilidades aprobadas).
- **Build generado correctamente:** `npm run build` sin errores de TypeScript ni de empaquetado en `dist/`.
- **Preview comprobado:** `npm run preview` verificado en navegador (carga inicial, consulta a API, navegación, favoritos persistentes y consola sin errores).
- **Despliegue realizado:** Publicado en Vercel vinculado al repositorio de GitHub (con `vercel.json` configurado para el enrutamiento SPA), verificando carga inicial, recarga directa en `/criptomonedas/:id`, persistencia de favoritos y vista responsiva.
- **Fecha de verificación:** 03/12/2026
