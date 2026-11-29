import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AmazonHome } from './amazon/AmazonHome';
import './amazon/amazon.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AmazonHome />
  </StrictMode>
);
