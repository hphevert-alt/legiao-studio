import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    try {
      const base = import.meta.env.BASE_URL || '/';
      const swUrl = `${base}sw.js`;
      navigator.serviceWorker.register(swUrl, { scope: base }).catch(() => {
        // Silent fallback so preview or restricted contexts never break.
      });
    } catch {
      // Ignore registration failures safely.
    }
  });
}
