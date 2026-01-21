import { StrictMode } from 'react';
import './index.css';
import { createRoot } from 'react-dom/client';
import { RandomQuotesGenerator } from './App';

const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <div className="py-10 px-5">
      <RandomQuotesGenerator />
    </div>
  </StrictMode>
);
