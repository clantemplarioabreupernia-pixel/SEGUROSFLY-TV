const s=document.createElement('style');s.id='sf-exact-match';s.textContent="\n  html, body, #root, #root > div, main {\n    background-color: #153450 !important;\n    font-family: 'Nunito Sans', -apple-system, BlinkMacSystemFont, sans-serif !important;\n  }\n\n  /* Todas las tarjetas y paneles en BLANCO PURO (#FFFFFF) con esquinas redondeadas */\n  #root .rounded-xl, #root .rounded-2xl, #root .rounded-lg, #root section, #root article {\n    background-color: #ffffff !important;\n    border: 1px solid rgba(255, 255, 255, 0.2) !important;\n    border-radius: 20px !important;\n    box-shadow: 0 12px 28px rgba(8, 22, 36, 0.35) !important;\n  }\n\n  /* Títulos y textos dentro de tarjetas blancas en Azul Marino (#153450) y Gris Oscuro (#334155) */\n  #root .rounded-xl h1, #root .rounded-xl h2, #root .rounded-xl h3, #root .rounded-xl h4,\n  #root .rounded-2xl h1, #root .rounded-2xl h2, #root .rounded-2xl h3, #root .rounded-2xl h4 {\n    color: #153450 !important;\n    font-weight: 800 !important;\n  }\n\n  #root .rounded-xl p, #root .rounded-xl span, #root .rounded-xl label, #root .rounded-xl div,\n  #root .rounded-2xl p, #root .rounded-2xl span, #root .rounded-2xl label, #root .rounded-2xl div {\n    color: #334155 !important;\n    font-weight: 600 !important;\n  }\n\n  /* Títulos sueltos sobre el fondo azul en Blanco Puro */\n  #root > div > h1, #root > div > h2, #root > div > p {\n    color: #ffffff !important;\n  }\n\n  /* Botones píldora modernos */\n  #root button {\n    background-color: #153450 !important;\n    color: #ffffff !important;\n    border: none !important;\n    border-radius: 9999px !important;\n    font-weight: 700 !important;\n    box-shadow: 0 2px 6px rgba(21, 52, 80, 0.25) !important;\n  }\n  #root button:hover {\n    background-color: #f8b133 !important;\n    color: #153450 !important;\n  }\n\n  /* Barra superior */\n  header { background-color: #ffffff !important; }\n  header > div:first-child { background-color: #153450 !important; }\n  header > div:first-child, header > div:first-child * { color: #ffffff !important; }\n  header a { background-color: #f8b133 !important; color: #153450 !important; border-radius: 9999px !important; font-weight: 800 !important; }\n";document.head.appendChild(s);
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);








