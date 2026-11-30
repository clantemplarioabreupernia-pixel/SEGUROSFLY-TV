const s=document.createElement('style');s.id='sf-exact-match';s.textContent="\n  html, body, #root, #root > div, main {\n    background-color: #153450 !important;\n    font-family: 'Nunito Sans', -apple-system, BlinkMacSystemFont, sans-serif !important;\n    font-size: 16px !important;\n  }\n\n  /* Tarjetas Blancas con aire y esquinas redondeadas */\n  #root .rounded-xl, #root .rounded-2xl, #root .rounded-lg, #root section, #root article {\n    background-color: #ffffff !important;\n    border: 1px solid rgba(255, 255, 255, 0.25) !important;\n    border-radius: 20px !important;\n    box-shadow: 0 12px 28px rgba(8, 22, 36, 0.35) !important;\n  }\n\n  /* Títulos más grandes y nítidos en Azul Marino #153450 */\n  #root h1, #root h2, #root h3, #root h4 {\n    color: #153450 !important;\n    font-weight: 800 !important;\n    font-size: 1.15rem !important;\n    line-height: 1.35 !important;\n  }\n\n  /* Textos y descripciones un poco más grandes (14px-15px) y oscuros */\n  #root p, #root span, #root label, #root div {\n    color: #1e293b !important;\n    font-weight: 700 !important;\n    font-size: 0.92rem !important;\n    line-height: 1.4 !important;\n  }\n\n  /* BOTONES 100% VISIBLES: Fondo Azul Marino #153450 + Letra BLANCA PURA (#FFFFFF) en todo su interior */\n  #root button {\n    background-color: #153450 !important;\n    color: #ffffff !important;\n    border: 2px solid #153450 !important;\n    border-radius: 9999px !important;\n    font-weight: 800 !important;\n    font-size: 0.88rem !important;\n    padding: 0.55rem 1.1rem !important;\n    opacity: 1 !important;\n    visibility: visible !important;\n    cursor: pointer !important;\n    box-shadow: 0 3px 8px rgba(21, 52, 80, 0.28) !important;\n  }\n\n  #root button *, #root button span, #root button div, #root button svg {\n    color: #ffffff !important;\n    background-color: transparent !important;\n    font-weight: 800 !important;\n    font-size: 0.88rem !important;\n  }\n\n  /* Al pasar el cursor sobre el botón: Amarillo Dorado #F8B133 con letra Azul Marino */\n  #root button:hover {\n    background-color: #f8b133 !important;\n    border-color: #f8b133 !important;\n    color: #153450 !important;\n  }\n  #root button:hover *, #root button:hover span, #root button:hover div {\n    color: #153450 !important;\n  }\n\n  /* Etiquetas de estado (PVW / PGM) claras */\n  #root span[class*=\"rounded\"] {\n    background-color: #e2e8f0 !important;\n    color: #153450 !important;\n    padding: 0.2rem 0.65rem !important;\n    font-size: 0.82rem !important;\n    font-weight: 800 !important;\n  }\n\n  /* Barra superior */\n  header { background-color: #ffffff !important; }\n  header > div:first-child { background-color: #153450 !important; }\n  header > div:first-child, header > div:first-child * {\n    color: #ffffff !important;\n    font-size: 0.85rem !important;\n  }\n  header a {\n    background-color: #f8b133 !important;\n    color: #153450 !important;\n    border-radius: 9999px !important;\n    font-weight: 800 !important;\n    font-size: 0.9rem !important;\n  }\n";document.head.appendChild(s);
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);








