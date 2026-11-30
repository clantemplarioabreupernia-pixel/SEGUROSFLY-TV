const s=document.createElement('style');s.id='sf-white-clean';s.textContent="\n  html, body, #root, #root > div, main {\n    background-color: #153450 !important;\n    font-family: 'Nunito Sans', 'Exo 2', sans-serif !important;\n    -webkit-font-smoothing: antialiased;\n  }\n  #root .rounded-xl, #root .rounded-2xl {\n    background-color: #ffffff !important;\n    border: 1px solid rgba(255, 255, 255, 0.2) !important;\n    border-radius: 18px !important;\n    box-shadow: 0 10px 25px rgba(5, 15, 28, 0.35) !important;\n  }\n  #root .rounded-xl h1, #root .rounded-xl h2, #root .rounded-xl h3, #root .rounded-xl h4,\n  #root .rounded-2xl h1, #root .rounded-2xl h2, #root .rounded-2xl h3, #root .rounded-2xl h4 {\n    color: #153450 !important;\n    font-weight: 800 !important;\n  }\n  #root .rounded-xl p, #root .rounded-xl label, #root .rounded-xl span,\n  #root .rounded-2xl p, #root .rounded-2xl label, #root .rounded-2xl span {\n    color: #1e293b !important;\n    font-weight: 700 !important;\n  }\n  button, #root button, #root .rounded-xl button, #root .rounded-2xl button {\n    background-color: #153450 !important;\n    background: #153450 !important;\n    color: #ffffff !important;\n    border: 2px solid #153450 !important;\n    border-radius: 9999px !important;\n    font-weight: 800 !important;\n    padding: 0.45rem 1rem !important;\n    opacity: 1 !important;\n  }\n  button *, #root button *, #root .rounded-xl button *, #root .rounded-2xl button * {\n    color: #ffffff !important;\n    background: transparent !important;\n    background-color: transparent !important;\n  }\n  button:hover, #root button:hover {\n    background-color: #f8b133 !important;\n    background: #f8b133 !important;\n    border-color: #f8b133 !important;\n    color: #153450 !important;\n  }\n  button:hover *, #root button:hover * {\n    color: #153450 !important;\n  }\n  header { background-color: #ffffff !important; }\n  header > div:first-child { background-color: #153450 !important; }\n  header > div:first-child, header > div:first-child * { color: #ffffff !important; }\n  header a {\n    background-color: #f8b133 !important;\n    color: #153450 !important;\n    border-radius: 9999px !important;\n    font-weight: 900 !important;\n  }\n";document.head.appendChild(s);
// A11y & CLS auto-enhancer
(() => {
  const enhance = () => {
    document.querySelectorAll('button').forEach((btn, idx) => {
      if (!btn.textContent?.trim() && !btn.getAttribute('aria-label')) {
        btn.setAttribute('aria-label', btn.title || 'Control de emisión ' + (idx + 1));
      }
    });
    document.querySelectorAll('select, input').forEach((el, idx) => {
      if (!el.getAttribute('aria-label') && !el.id) {
        el.setAttribute('aria-label', el.getAttribute('placeholder') || 'Campo de control ' + (idx + 1));
      }
    });
    document.querySelectorAll('img').forEach((img) => {
      if (!img.getAttribute('width')) img.setAttribute('width', '160');
      if (!img.getAttribute('height')) img.setAttribute('height', '44');
    });
    document.querySelectorAll('video').forEach((v) => {
      if (!v.getAttribute('preload')) v.setAttribute('preload', 'metadata');
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enhance);
  else enhance();
  new MutationObserver(enhance).observe(document.documentElement, { childList: true, subtree: true });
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








