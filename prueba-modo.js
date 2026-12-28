'use strict';
/* ═══ MODO PRUEBA · solo lo usa prueba.html. Se carga ANTES que todo lo demás ═══
   · Lo que se guarda en el celular (carrito, nombre, preferencias) queda aparte del de la web real.
   · No se puede pedir: ni WhatsApp ni cocina (cocina.js no se carga).
   · Sin cuenta ni Puntos Z: prueba.html además bloquea Firebase, así que desde acá no se escribe nada en la base. */
(() => {
  document.documentElement.setAttribute('data-prueba', '');
  window.Z18_PRUEBA = true;

  // ── 1) memoria aparte ──
  const P = 'prueba:', S = Storage.prototype, leer = S.getItem, poner = S.setItem, sacar = S.removeItem;
  S.getItem = function (k) { return leer.call(this, P + k); };
  S.setItem = function (k, v) { return poner.call(this, P + k, v); };
  S.removeItem = function (k) { return sacar.call(this, P + k); };

  // ── 2) no se puede pedir ──
  const AVISO = 'Modo prueba: acá no se puede pedir.';
  const esWa = u => /^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(String(u || ''));
  const avisar = () => { const t = document.getElementById('toast'); if (!t) return; t.textContent = AVISO; t.classList.remove('opacity-0', 'translate-y-4'); clearTimeout(avisar.id); avisar.id = setTimeout(() => t.classList.add('opacity-0', 'translate-y-4'), 2600); };
  const abrir = window.open;
  window.open = function (u, ...resto) { if (esWa(u)) { avisar(); return null; } return abrir.call(window, u, ...resto); };
  const frenar = e => {
    const a = e.target.closest && e.target.closest('#send, a[data-wa-prueba], a[href*="wa.me"], #upsellYes, #upsellNo');
    if (!a) return;
    e.preventDefault(); e.stopImmediatePropagation(); avisar();
  };
  ['click', 'auxclick', 'contextmenu'].forEach(t => window.addEventListener(t, frenar, true));
  // los enlaces de WhatsApp se quedan sin dirección (tampoco sirve «abrir en otra pestaña»)
  const apagar = () => document.querySelectorAll('a[href]').forEach(a => {
    if (!esWa(a.getAttribute('href'))) return;
    a.removeAttribute('href'); a.setAttribute('data-wa-prueba', '');
    if (a.id === 'send') { a.textContent = 'Pedidos desactivados (modo prueba)'; a.setAttribute('aria-disabled', 'true'); }
  });
  document.addEventListener('DOMContentLoaded', () => {
    apagar();
    new MutationObserver(apagar).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['href'] });
  });
})();
