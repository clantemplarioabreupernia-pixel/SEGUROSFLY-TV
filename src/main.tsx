const s=document.createElement('style');s.id='sf-webgl-theme';s.textContent="\n    html, body, #root { background: #071524 !important; font-family: 'Nunito Sans', sans-serif !important; }\n    #root .rounded-xl, #root .rounded-2xl { background: rgba(255,255,255,0.96) !important; border: 2px solid #f8b133 !important; box-shadow: 0 10px 30px rgba(0,0,0,0.45) !important; }\n    #root p, #root span, #root label, #root h1, #root h2, #root h3, #root h4, #root div { color: #09131f !important; font-weight: 800 !important; }\n    #root button { background: #123550 !important; color: #ffffff !important; border: 2px solid #f8b133 !important; font-weight: 800 !important; }\n    #root button:hover { background: #f8b133 !important; color: #09131f !important; }\n    header { background: #ffffff !important; }\n    header > div:first-child { background: #123550 !important; }\n    header > div:first-child * { color: #ffffff !important; }\n    header a { background: #f8b133 !important; color: #09131f !important; font-weight: 900 !important; }\n  ";document.head.appendChild(s);
﻿import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);








