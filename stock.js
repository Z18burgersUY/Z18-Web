/* Z18 · Stock (Actualización 1)
   El personal marca productos como agotados en admin.html → documento config/stock de Firestore: { agotados: ['Smash', …] }.
   Acá la web lo lee (sin cargar el SDK de Firebase: una sola consulta liviana), lo repasa cada minuto mientras está a la vista,
   y apaga los botones de lo agotado. Si la consulta falla, la web sigue igual que siempre: nunca frena un pedido por un error.
   Los nombres tienen que ser EXACTAMENTE los de MENU (app.js) y los de CARTA_STOCK (admin.js). */
(() => {
  'use strict';
  const URL_STOCK = 'https://firestore.googleapis.com/v1/projects/z18-web-64b28/databases/(default)/documents/config/stock?key=AIzaSyADbG0ywKt-RAsaExZsGJ6dVXdI5iMsTkE';
  const CADA_MS = 60000;
  let agotados = new Set(), pidiendo = null;

  const css = document.createElement('style');
  css.textContent = '[data-add].z18-agotado{opacity:.55;cursor:not-allowed;filter:grayscale(1)}'
    + '.menu-card.z18-sin-stock .photo img{filter:grayscale(1);opacity:.5}';
  document.head.appendChild(css);

  const agotado = nombre => agotados.has(nombre);

  const pintarBoton = b => {
    let nombre; try { nombre = decodeURIComponent(b.dataset.add); } catch (e) { return; }
    const sin = agotado(nombre);
    if (sin === b.classList.contains('z18-agotado')) return;
    if (sin) {
      b._z18 = { html: b.innerHTML, label: b.getAttribute('aria-label') };
      b.textContent = 'Agotado';
      b.setAttribute('aria-label', `${nombre}: agotado`);
    } else if (b._z18) {
      b.innerHTML = b._z18.html;
      if (b._z18.label === null) b.removeAttribute('aria-label'); else b.setAttribute('aria-label', b._z18.label);
    }
    b.classList.toggle('z18-agotado', sin);
    b.disabled = sin;
    const tarjeta = b.closest('.menu-card');
    if (tarjeta) tarjeta.classList.toggle('z18-sin-stock', sin);
  };
  const pintar = () => document.querySelectorAll('[data-add]').forEach(pintarBoton);

  const aplicar = lista => {
    const nuevo = new Set(lista);
    if (nuevo.size === agotados.size && lista.every(n => agotados.has(n))) return;
    agotados = nuevo;
    pintar();
    document.dispatchEvent(new CustomEvent('z18:stock'));
  };

  const actualizar = () => pidiendo || (pidiendo = fetch(URL_STOCK, { cache: 'no-store' })
    .then(async r => {
      if (r.status === 404) return aplicar([]);                    // todavía nunca se marcó nada
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const doc = await r.json();
      const valores = ((((doc.fields || {}).agotados || {}).arrayValue || {}).values) || [];
      aplicar(valores.map(v => v.stringValue).filter(s => typeof s === 'string'));
    })
    .catch(e => console.warn('[Z18 stock] No se pudo leer el stock:', e.message))
    .finally(() => { pidiendo = null; }));

  window.Z18Stock = { agotado, actualizar, pintar };

  const arrancar = () => {
    pintar(); actualizar();
    setInterval(() => { if (!document.hidden) actualizar(); }, CADA_MS);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) actualizar(); });
    window.addEventListener('online', actualizar);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar); else arrancar();
})();
