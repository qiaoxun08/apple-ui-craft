import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '../../tokens/generated/ui-craft.css';
import './styles/global.css';
import './styles/comparison.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
