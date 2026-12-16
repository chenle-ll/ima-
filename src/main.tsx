import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import ImaApp from './ima/ImaApp';
import './ima/ima.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ImaApp />
  </StrictMode>,
);
