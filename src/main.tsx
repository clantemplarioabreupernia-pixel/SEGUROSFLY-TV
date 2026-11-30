const s=document.createElement('style');s.id='sf-web-authentic';s.textContent="\n  html, body, #root {\n    background-color: #153450 !important;\n    font-family: 'Nunito Sans', -apple-system, BlinkMacSystemFont, sans-serif !important;\n    -webkit-font-smoothing: antialiased;\n  }\n\n  /* Tarjetas blancas suaves con esquinas muy redondeadas, SIN bordes amarillos gruesos */\n  #root .rounded-xl, #root .rounded-2xl {\n    background-color: #ffffff !important;\n    border: 1px solid rgba(21, 52, 80, 0.12) !important;\n    border-radius: 20px !important;\n    box-shadow: 0 10px 25px -5px rgba(10, 25, 41, 0.25) !important;\n  }\n\n  /* Títulos principales en Azul Marino SegurosFly (#153450) con peso limpio */\n  #root h1, #root h2, #root h3, #root h4 {\n    color: #153450 !important;\n    font-weight: 800 !important;\n    letter-spacing: -0.01em !important;\n  }\n\n  /* Textos y descripciones en Gris Pizarra Oscuro (#334155) limpio y descansado */\n  #root p, #root span, #root label, #root div {\n    color: #334155 !important;\n    font-weight: 600 !important;\n  }\n\n  /* Botones estilo píldora modernos de ://segurosfly.com */\n  #root button {\n    background-color: #153450 !important;\n    color: #ffffff !important;\n    border: none !important;\n    border-radius: 9999px !important;\n    font-weight: 700 !important;\n    padding-left: 1rem !important;\n    padding-right: 1rem !important;\n    box-shadow: 0 2px 6px rgba(21, 52, 80, 0.2) !important;\n    transition: all 0.2s ease !important;\n  }\n\n  #root button:hover {\n    background-color: #f8b133 !important;\n    color: #153450 !important;\n  }\n\n  /* Etiquetas de estado (PVW / PGM) limpias */\n  #root span[class*=\"rounded\"] {\n    background-color: #eef4fa !important;\n    color: #153450 !important;\n    border: 1px solid #cbd5e1 !important;\n    font-weight: 700 !important;\n  }\n\n  /* Barra superior idéntica a ://segurosfly.com */\n  header {\n    background-color: #ffffff !important;\n    border-bottom: none !important;\n  }\n  header > div:first-child {\n    background-color: #153450 !important;\n  }\n  header > div:first-child, header > div:first-child * {\n    color: #ffffff !important;\n    font-weight: 700 !important;\n  }\n  header a {\n    background-color: #f8b133 !important;\n    color: #153450 !important;\n    border-radius: 9999px !important;\n    font-weight: 800 !important;\n  }\n\n  /* Inputs limpios estilo formulario web SegurosFly */\n  input, textarea, select {\n    background-color: #f8fafc !important;\n    color: #153450 !important;\n    border: 1.5px solid #cbd5e1 !important;\n    border-radius: 12px !important;\n    font-weight: 600 !important;\n  }\n";document.head.appendChild(s);
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);








