import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import logo from './assets/dgfp-logo.png';

// DGFP logo as the browser-tab icon
for (const rel of ['icon', 'apple-touch-icon']) {
  const link = document.createElement('link');
  link.rel = rel;
  link.type = 'image/png';
  link.href = logo;
  document.head.appendChild(link);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
