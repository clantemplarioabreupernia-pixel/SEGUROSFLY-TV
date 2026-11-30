const s=document.createElement('style');s.id='sf-official-lighthouse';s.textContent="\n  :root {\n    --sf-navy: #123550;\n    --sf-navy-light: #153450;\n    --sf-gold: #F8B133;\n    --sf-white: #FFFFFF;\n    --sf-bg: #F8FAFC;\n    --color-pgm: #EF4444;\n    --color-pvw: #10B981;\n  }\n\n  html, body, #root, #root > div, main {\n    background-color: var(--sf-bg) !important;\n    color: var(--sf-navy) !important;\n    font-family: 'Nunito Sans', 'Exo 2', sans-serif !important;\n    -webkit-font-smoothing: antialiased;\n  }\n\n  /* Tarjetas blancas limpias con borde sutil y sombra ejecutiva */\n  #root .rounded-xl, #root .rounded-2xl {\n    background-color: var(--sf-white) !important;\n    border: 1px solid #CBD5E1 !important;\n    border-radius: 16px !important;\n    box-shadow: 0 4px 16px rgba(18, 53, 80, 0.08) !important;\n  }\n\n  #root .rounded-xl h1, #root .rounded-xl h2, #root .rounded-xl h3,\n  #root .rounded-2xl h1, #root .rounded-2xl h2, #root .rounded-2xl h3 {\n    color: var(--sf-navy) !important;\n    font-weight: 800 !important;\n  }\n\n  #root .rounded-xl p, #root .rounded-xl label, #root .rounded-xl span,\n  #root .rounded-2xl p, #root .rounded-2xl label, #root .rounded-2xl span {\n    color: #1E293B !important;\n    font-weight: 700 !important;\n  }\n\n  /* Barra superior Cyber Week 70% OFF con contraste WCAG > 8:1 */\n  header { background-color: var(--sf-white) !important; border-bottom: 1px solid #E2E8F0 !important; }\n  header > div:first-child { background-color: var(--sf-navy-light) !important; }\n  header > div:first-child, header > div:first-child * {\n    color: var(--sf-white) !important;\n    font-weight: 800 !important;\n  }\n  header a {\n    background-color: var(--sf-gold) !important;\n    color: var(--sf-navy) !important;\n    border-radius: 9999px !important;\n    font-weight: 900 !important;\n  }\n\n  /* Botones operativos: Azul Marino #123550 + Letra Blanca, hover Dorado #F8B133 */\n  button, #root button {\n    background-color: var(--sf-navy) !important;\n    background: var(--sf-navy) !important;\n    color: var(--sf-white) !important;\n    border: 1.5px solid var(--sf-navy) !important;\n    border-radius: 9999px !important;\n    font-weight: 800 !important;\n    padding: 0.45rem 1rem !important;\n    opacity: 1 !important;\n  }\n  button *, #root button * {\n    color: var(--sf-white) !important;\n    background: transparent !important;\n  }\n  button:hover, #root button:hover {\n    background-color: var(--sf-gold) !important;\n    background: var(--sf-gold) !important;\n    border-color: var(--sf-gold) !important;\n    color: var(--sf-navy) !important;\n  }\n  button:hover *, #root button:hover * {\n    color: var(--sf-navy) !important;\n  }\n";document.head.appendChild(s);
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








