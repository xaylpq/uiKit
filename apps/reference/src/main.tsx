import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@xaylpq/ui-kit/styles.css';
import './reference.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
