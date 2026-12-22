import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/index.css';

// ===== Başlanğıc =====
// React tətbiqini səhifədəki #root elementinə yerləşdiririk
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
