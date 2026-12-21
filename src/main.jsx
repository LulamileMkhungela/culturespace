import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { WishlistProvider } from './context/WishlistContext.jsx';
import { getGitHubPagesFallbackLocation } from './utils/github-pages.js';
import { getRouterMode, normalizePrerenderedStoryPath } from './utils/router-mode.js';
import './index.css';

const baseUrl = import.meta.env.BASE_URL;
const normalizedStoryPath = normalizePrerenderedStoryPath(baseUrl, window.location.pathname);
if (normalizedStoryPath) {
  const { search, hash } = window.location;
  window.history.replaceState(window.history.state, '', `${normalizedStoryPath}${search}${hash}`);
}
const useHashRouter = getRouterMode(baseUrl, window.location.pathname) === 'hash';
const Router = useHashRouter ? HashRouter : BrowserRouter;
const routerProps = useHashRouter
  ? { future: { v7_startTransition: true, v7_relativeSplatPath: true } }
  : { basename: baseUrl };
const fallbackLocation = getGitHubPagesFallbackLocation(window.location.search, baseUrl, useHashRouter);
if (fallbackLocation) window.history.replaceState(window.history.state, '', fallbackLocation);

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router {...routerProps}>
      <WishlistProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </WishlistProvider>
    </Router>
  </React.StrictMode>
);
