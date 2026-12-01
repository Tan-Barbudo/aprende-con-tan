import {StrictMode, Suspense} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={<div role="status" className="min-h-screen flex items-center justify-center bg-[#121212] text-white">Cargando Aprende con Tan…</div>}>
      <App />
    </Suspense>
  </StrictMode>,
);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js').catch(error => {
      console.warn('No se pudo registrar la aplicación instalable:', error);
    });
  });
}
