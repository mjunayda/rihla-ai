import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Fonts per SPEC §1 & Prompt: Plus Jakarta Sans 400–800, JetBrains Mono 400/500/700, Tajawal 700
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';

import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';

import '@fontsource/tajawal/700.css';

// Global stylesheet with Tailwind v4 and semantic tokens
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
