const s=document.createElement('style');s.id='sf-gold-legible';s.textContent="\n  :root {\n    --sf-navy: #123550;\n    --sf-gold: #F8B133;\n    --sf-gold-hover: #e5a12e;\n    --sf-white: #FFFFFF;\n    --sf-bg: #F4F7FB;\n  }\n\n  html, body, #root, #root > div, main {\n    background-color: var(--sf-bg) !important;\n    font-family: 'Nunito Sans', 'Exo 2', sans-serif !important;\n    -webkit-font-smoothing: antialiased;\n  }\n\n  /* Tarjetas blancas limpias */\n  #root .rounded-xl, #root .rounded-2xl {\n    background-color: var(--sf-white) !important;\n    border: 1.5px solid #CBD5E1 !important;\n    border-radius: 18px !important;\n    box-shadow: 0 4px 14px rgba(18, 53, 80, 0.08) !important;\n  }\n\n  /* Textos sobre superficies blancas */\n  #root h1, #root h2, #root h3, #root h4 {\n    color: var(--sf-navy) !important;\n    font-weight: 800 !important;\n  }\n  #root p, #root label {\n    color: #1E293B !important;\n    font-weight: 700 !important;\n  }\n\n  /* CUALQUIER caja con fondo Azul Marino (#123550 / #153450 / slate-900): TODO su texto en BLANCO PURO (#FFFFFF) */\n  [class*=\"bg-[#123550]\"], [class*=\"bg-[#153450]\"], [class*=\"bg-slate-9\"], [class*=\"bg-neutral-9\"],\n  header > div:first-child {\n    background-color: var(--sf-navy) !important;\n  }\n  [class*=\"bg-[#123550]\"] *, [class*=\"bg-[#153450]\"] *, [class*=\"bg-slate-9\"] *, [class*=\"bg-neutral-9\"] *,\n  header > div:first-child, header > div:first-child * {\n    color: var(--sf-white) !important;\n    font-weight: 800 !important;\n  }\n\n  /* BOTONES DORADOS SEGUROSFLY (#F8B133) con texto Azul Marino Oscuro (#123550) 100% visible */\n  button, #root button {\n    background-color: var(--sf-gold) !important;\n    background: var(--sf-gold) !important;\n    color: var(--sf-navy) !important;\n    border: 1.5px solid #d9961f !important;\n    border-radius: 9999px !important;\n    font-weight: 900 !important;\n    padding: 0.45rem 1rem !important;\n    opacity: 1 !important;\n    box-shadow: 0 2px 6px rgba(248, 177, 51, 0.35) !important;\n  }\n  button *, #root button * {\n    color: var(--sf-navy) !important;\n    background: transparent !important;\n    font-weight: 900 !important;\n  }\n\n  /* Hover en Azul Marino con letra Blanca */\n  button:hover, #root button:hover {\n    background-color: var(--sf-navy) !important;\n    background: var(--sf-navy) !important;\n    border-color: var(--sf-navy) !important;\n    color: var(--sf-white) !important;\n  }\n  button:hover *, #root button:hover * {\n    color: var(--sf-white) !important;\n  }\n\n  /* Etiquetas de estado (PVW PREVIA / PGM AL AIRE) nítidas */\n  #root span[class*=\"rounded-full\"] {\n    background-color: var(--sf-navy) !important;\n    color: var(--sf-gold) !important;\n    padding: 0.25rem 0.75rem !important;\n    font-weight: 900 !important;\n  }\n\n  header { background-color: var(--sf-white) !important; }\n  header a {\n    background-color: var(--sf-gold) !important;\n    color: var(--sf-navy) !important;\n    border-radius: 9999px !important;\n    font-weight: 900 !important;\n  }\n";document.head.appendChild(s);
// A11y & CLS auto-enhancer
(() => {
  const fixA11y = () => {
    document.querySelectorAll('button').forEach((b, i) => {
      if (!b.textContent?.trim() && !b.getAttribute('aria-label')) {
        b.setAttribute('aria-label', b.title || 'Control de emisión ' + (i + 1));
      }
    });
    document.querySelectorAll('select, input').forEach((el, i) => {
      const label = el.getAttribute('placeholder') || el.getAttribute('name') || 'Control de estudio ' + (i + 1);
      if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', label);
      if (!el.getAttribute('title')) el.setAttribute('title', label);
    });
    document.querySelectorAll('img').forEach((img) => {
      if (!img.getAttribute('width')) img.setAttribute('width', '180');
      if (!img.getAttribute('height')) img.setAttribute('height', '44');
    });
    document.querySelectorAll('video').forEach((v) => {
      if (!v.getAttribute('preload')) v.setAttribute('preload', 'metadata');
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fixA11y);
  else fixA11y();
  new MutationObserver(fixA11y).observe(document.documentElement, { childList: true, subtree: true });
})();
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);








