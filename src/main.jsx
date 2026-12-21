import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { WishlistProvider } from './context/WishlistContext.jsx';
import { getGitHubPagesFallbackPath } from './utils/github-pages.js';
import './index.css';

const fallbackPath = getGitHubPagesFallbackPath(window.location.search, import.meta.env.BASE_URL);
if (fallbackPath) window.history.replaceState(window.history.state, '', fallbackPath);

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <WishlistProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </WishlistProvider>
    </BrowserRouter>
  </React.StrictMode>
);
