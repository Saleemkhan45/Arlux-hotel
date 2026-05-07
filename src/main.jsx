import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App.jsx';
import './index.css';

function scheduleWhenBrowserIsIdle(task) {
  if (typeof window === 'undefined') {
    return;
  }

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(task, { timeout: 1500 });
    return;
  }

  window.setTimeout(task, 1);
}

function scheduleLuxuryCursor() {
  if (typeof window === 'undefined') {
    return;
  }

  const canUseLuxuryCursor = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!canUseLuxuryCursor || prefersReducedMotion) {
    return;
  }

  let hasLoadedCursor = false;

  const loadLuxuryCursor = () => {
    if (hasLoadedCursor) {
      return;
    }

    hasLoadedCursor = true;

    void Promise.all([import('./cursor.css'), import('./cursor.js')]).then(
      ([, cursorModule]) => {
        cursorModule.initLuxuryCursor();
      }
    );
  };

  const handlePointerIntent = (event) => {
    if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
      return;
    }

    loadLuxuryCursor();
  };

  scheduleWhenBrowserIsIdle(() => {
    window.addEventListener('pointermove', handlePointerIntent, { passive: true, once: true });
    window.addEventListener('pointerdown', handlePointerIntent, { passive: true, once: true });
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter
      future={{
        v7_relativeSplatPath: true,
        v7_startTransition: true,
      }}
    >
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);

scheduleLuxuryCursor();
