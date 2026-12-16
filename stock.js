/* Z18 · Stock (Actualización 1) y local abierto/cerrado a mano (Actualización 2: documento config/local = { modo, hasta })
   y precios / productos ocultos (Actualización 3: documento config/carta = { precios: { nombre: pesos }, ocultos: [] })
   y productos nuevos (3B: config/nuevos = { productos: { id: datos } }; cada foto aparte en fotos_productos/{id}, se baja una sola vez)
   El personal marca productos como agotados en admin.html → documento config/stock de Firestore: { agotados: ['Smash', …] }.
   Acá la web lo lee (sin cargar el SDK de Firebase: una sola consulta liviana), lo repasa cada minuto mientras está a la vista,
   y apaga los botones de lo agotado. Si la consulta falla, la web sigue igual que siempre: nunca frena un pedido por un error.
   Los nombres tienen que ser EXACTAMENTE los de MENU (app.js) y los de CARTA_STOCK (admin.js). */
(() => {
  'use strict';
  const URL_STOCK = 'https://firestore.googleapis.com/v1/projects/z18-web-64b28/databases/(default)/documents/config/stock?key=AIzaSyADbG0ywKt-RAsaExZsGJ6dVXdI5iMsTkE';
  const URL_LOCAL = URL_STOCK.replace('/config/stock?', '/config/local?');
  const CADA_MS = 60000;
  let agotados = new Set(), pidiendo = null, pidiendoLocal = null, manual = { modo: 'auto', hasta: 0 }, modoVisto = 'auto';

  // 'abierto' | 'cerrado' | 'auto'. Un cambio manual vence solo (hasta): después manda el horario de siempre.
  const modoLocal = () => (Date.now() < manual.hasta && (manual.modo === 'abierto' || manual.modo === 'cerrado') ? manual.modo : 'auto');
  const revisarLocal = () => {
    const m = modoLocal();
    if (m === modoVisto) return;
    modoVisto = m;
    document.dispatchEvent(new CustomEvent('z18:local'));
  };

  const URL_CARTA = URL_STOCK.replace('/config/stock?', '/config/carta?');
  const CLAVE_CARTA = 'z18_carta';                     // la última carta leída: así al abrir no se ven un instante los precios viejos
  let carta = { precios: {}, ocultos: [] }, pidiendoCarta = null;
  const limpiaCarta = c => ({
    precios: Object.fromEntries(Object.entries((c && c.precios) || {}).filter(([, p]) => Number.isInteger(p) && p > 0 && p <= 100000)),
    ocultos: (Array.isArray(c && c.ocultos) ? c.ocultos : []).filter(n => typeof n === 'string').sort()
  });
  try { carta = limpiaCarta(JSON.parse(localStorage.getItem(CLAVE_CARTA))); } catch (e) {}
  const aplicarCarta = nueva => {
    const c = limpiaCarta(nueva);
    if (JSON.stringify(c) === JSON.stringify(carta)) return;
    carta = c;
    try { localStorage.setItem(CLAVE_CARTA, JSON.stringify(c)); } catch (e) {}
    document.dispatchEvent(new CustomEvent('z18:carta'));
  };
  const actualizarCarta = () => pidiendoCarta || (pidiendoCarta = fetch(URL_CARTA, { cache: 'no-store' })
    .then(async r => {
      if (r.status === 404) return aplicarCarta({});
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const f = (await r.json()).fields || {};
      const precios = ((f.precios || {}).mapValue || {}).fields || {};
      aplicarCarta({
        precios: Object.fromEntries(Object.entries(precios).map(([n, v]) => [n, Number(v.integerValue)])),
        ocultos: ((((f.ocultos || {}).arrayValue || {}).values) || []).map(v => v.stringValue)
      });
    })
    .catch(e => console.warn('[Z18 carta] No se pudieron leer los precios:', e.message))
    .finally(() => { pidiendoCarta = null; }));

  const URL_NUEVOS = URL_STOCK.replace('/config/stock?', '/config/nuevos?');
  const urlFotoNueva = id => URL_STOCK.replace('/config/stock?', `/fotos_productos/${id}?`);
  const CLAVE_NUEVOS = 'z18_nuevos', CLAVE_FOTO = 'z18_foto_';
  const FOTO_VALIDA = /^data:image\/(webp|jpeg);base64,[A-Za-z0-9+/=]+$/;
  let productos = [], pidiendoNuevos = null;
  const fotos = {};                                    // id → { v, foto }
  const limpios = lista => (Array.isArray(lista) ? lista : [])
    .filter(p => p && /^p[a-z0-9]{10}$/.test(p.id) && typeof p.nombre === 'string' && Number.isInteger(p.precio) && p.precio > 0 && p.precio <= 100000)
    .sort((a, b) => (a.creado - b.creado) || a.id.localeCompare(b.id));
  const leerFoto = id => { try { const f = JSON.parse(localStorage.getItem(CLAVE_FOTO + id)); if (f && FOTO_VALIDA.test(f.foto)) fotos[id] = f; } catch (e) {} };
  try { productos = limpios(JSON.parse(localStorage.getItem(CLAVE_NUEVOS))); productos.forEach(p => leerFoto(p.id)); } catch (e) {}
  const avisarNuevos = () => document.dispatchEvent(new CustomEvent('z18:nuevos'));
  const pedirFotoNueva = async p => {
    const r = await fetch(urlFotoNueva(p.id), { cache: 'no-store' });
    if (!r.ok) throw new Error('foto: HTTP ' + r.status);
    const foto = (((await r.json()).fields || {}).foto || {}).stringValue || '';
    if (!FOTO_VALIDA.test(foto)) return;
    fotos[p.id] = { v: p.fotoV, foto };
    try { localStorage.setItem(CLAVE_FOTO + p.id, JSON.stringify(fotos[p.id])); } catch (e) {}   // sin lugar: se vuelve a bajar la próxima vez
    avisarNuevos();
  };
  const actualizarNuevos = () => pidiendoNuevos || (pidiendoNuevos = fetch(URL_NUEVOS, { cache: 'no-store' })
    .then(async r => {
      let lista = [];
      if (r.status !== 404) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const mapa = ((((await r.json()).fields || {}).productos || {}).mapValue || {}).fields || {};
        lista = Object.entries(mapa).map(([id, v]) => {
          const f = (v.mapValue || {}).fields || {}, texto = k => (f[k] || {}).stringValue || '', numero = k => Number((f[k] || {}).integerValue) || 0;
          return { id, nombre: texto('nombre'), categoria: texto('categoria'), descripcion: texto('descripcion'), precio: numero('precio'),
                   oculto: (f.oculto || {}).booleanValue === true, creado: numero('creado'), fotoV: numero('fotoV') };
        });
      }
      lista = limpios(lista);
      if (JSON.stringify(lista) !== JSON.stringify(productos)) {
        productos.filter(p => !lista.some(x => x.id === p.id)).forEach(p => { delete fotos[p.id]; try { localStorage.removeItem(CLAVE_FOTO + p.id); } catch (e) {} });
        productos = lista;
        try { localStorage.setItem(CLAVE_NUEVOS, JSON.stringify(lista)); } catch (e) {}
        avisarNuevos();
      }
      await Promise.all(productos.filter(p => !p.oculto && p.fotoV && (!fotos[p.id] || fotos[p.id].v !== p.fotoV)).map(pedirFotoNueva));
    })
    .catch(e => console.warn('[Z18 nuevos] No se pudieron leer los productos nuevos:', e.message))
    .finally(() => { pidiendoNuevos = null; }));

  // ── Actualización 4: avisos (franja + campanita) y ofertas con fecha de fin ──
  const URL_AVISOS = URL_STOCK.replace('/config/stock?', '/config/avisos?'), URL_OFERTAS = URL_STOCK.replace('/config/stock?', '/config/ofertas?');
  const plano = f => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, 'stringValue' in v ? v.stringValue : 'integerValue' in v ? Number(v.integerValue) : 'booleanValue' in v ? v.booleanValue : 'doubleValue' in v ? Number(v.doubleValue) : 'timestampValue' in v ? Date.parse(v.timestampValue) : null]));
  const leerMapaConfig = async (url, campo) => {
    const r = await fetch(url, { cache: 'no-store' });
    if (r.status === 404) return [];
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const mapa = ((((await r.json()).fields || {})[campo] || {}).mapValue || {}).fields || {};
    return Object.entries(mapa).map(([id, v]) => ({ ...plano((v.mapValue || {}).fields), id }));
  };
  const cacheCfg = {};                                                  // Actualización 6: un documento suelto de config/, se pide solo cuando hace falta (30 s de memoria)
  const leerConfig = nombre => {
    if (!/^[a-z]+$/.test(nombre)) return Promise.reject(new Error('nombre inválido'));
    const c = cacheCfg[nombre]; if (c && Date.now() - c.t < 30000) return c.p;
    const p = fetch(URL_STOCK.replace('/config/stock?', `/config/${nombre}?`), { cache: 'no-store' }).then(async r => {
      if (r.status === 404) return {};
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return plano((await r.json()).fields || {});
    });
    cacheCfg[nombre] = { t: Date.now(), p };
    p.catch(() => { if (cacheCfg[nombre] && cacheCfg[nombre].p === p) delete cacheCfg[nombre]; });
    return p;
  };
  const texto = (v, min, max) => typeof v === 'string' && v.length >= min && v.length <= max;
  const entero = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
  const crearLista = (url, campo, clave, valida, evento) => {
    let lista = [], pidiendo = null;
    try { lista = valida(JSON.parse(localStorage.getItem(clave))); } catch (e) {}
    const actualizar = () => pidiendo || (pidiendo = leerMapaConfig(url, campo)
      .then(l => {
        l = valida(l);
        if (JSON.stringify(l) !== JSON.stringify(lista)) {
          lista = l;
          try { localStorage.setItem(clave, JSON.stringify(l)); } catch (e) {}
          document.dispatchEvent(new CustomEvent(evento));
        }
      })
      .catch(e => console.warn('[Z18 ' + campo + '] No se pudo leer:', e.message))        // si falla se conserva lo último que se sabía
      .finally(() => { pidiendo = null; }));
    return { actualizar, lista: () => lista };
  };
  const listaAvisos = crearLista(URL_AVISOS, 'avisos', 'z18_avisos_cfg',
    l => (Array.isArray(l) ? l : []).filter(a => a && /^a[a-z0-9]{10}$/.test(a.id) && texto(a.titulo, 2, 60) && texto(a.texto || '', 0, 200) && entero(a.hasta, 0, 9e15) && entero(a.creado, 0, 9e15)).sort((a, b) => b.creado - a.creado), 'z18:avisos');
  const listaOfertas = crearLista(URL_OFERTAS, 'ofertas', 'z18_ofertas_cfg',
    l => (Array.isArray(l) ? l : []).filter(o => o && /^o[a-z0-9]{10}$/.test(o.id) && texto(o.nombre, 2, 60) && entero(o.precio, 1, 100000) && entero(o.hasta, 1, 9e15)).sort((a, b) => a.creado - b.creado), 'z18:ofertas');
  // ── Actualización 8: horario del local editable (config/horario = { lun…dom: '20:00-23:00' | '' , excepciones: { id: { fecha, turnos, nota } } }) ──
  const URL_HORARIO = URL_STOCK.replace('/config/stock?', '/config/horario?'), CLAVE_HORARIO = 'z18_horario_cfg';
  const DIAS_H = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom'];
  const HORA = '(?:[0-3]?\\d|4[0-7]):[0-5]\\d', TURNO_OK = new RegExp(`^(?:${HORA}-${HORA}(?:,${HORA}-${HORA})?)?$`);     // '' = cerrado; hasta 2 turnos por día
  const validaHorario = h => {
    if (!h || typeof h !== 'object' || !h.dias || !DIAS_H.every(d => typeof h.dias[d] === 'string' && TURNO_OK.test(h.dias[d]))) return null;   // doc roto: la web usa el horario escrito en el código
    const ex = (Array.isArray(h.excepciones) ? h.excepciones : []).filter(x => x && /^e[a-z0-9]{10}$/.test(x.id) && /^\d{4}-\d{2}-\d{2}$/.test(x.fecha) && typeof x.turnos === 'string' && TURNO_OK.test(x.turnos) && texto(x.nota || '', 0, 40));
    return { dias: Object.fromEntries(DIAS_H.map(d => [d, h.dias[d]])), excepciones: ex.sort((a, b) => (a.fecha < b.fecha ? -1 : 1)) };
  };
  let horario = null, pidiendoHorario = null;
  try { horario = validaHorario(JSON.parse(localStorage.getItem(CLAVE_HORARIO))); } catch (e) {}
  const actualizarHorario = () => pidiendoHorario || (pidiendoHorario = fetch(URL_HORARIO, { cache: 'no-store' })
    .then(async r => {
      let nuevo = null;
      if (r.status !== 404) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const f = (await r.json()).fields || {}, mapa = (((f.excepciones || {}).mapValue || {}).fields) || {};
        nuevo = validaHorario({
          dias: Object.fromEntries(DIAS_H.map(d => [d, (f[d] || {}).stringValue])),
          excepciones: Object.entries(mapa).map(([id, v]) => ({ ...plano((v.mapValue || {}).fields), id }))
        });
      }
      if (JSON.stringify(nuevo) !== JSON.stringify(horario)) {
        horario = nuevo;
        try { if (nuevo) localStorage.setItem(CLAVE_HORARIO, JSON.stringify(nuevo)); else localStorage.removeItem(CLAVE_HORARIO); } catch (e) {}
        document.dispatchEvent(new CustomEvent('z18:horario'));
      }
    })
    .catch(e => console.warn('[Z18 horario] No se pudo leer:', e.message))        // si falla se conserva lo último que se sabía
    .finally(() => { pidiendoHorario = null; }));
  // ── Actualización 9: cambios a productos que ya existían (config/ediciones = { items: { 'Nombre original': { nombre, descripcion, foto: id, fotoV } } }) ──
  const URL_EDIC = URL_STOCK.replace('/config/stock?', '/config/ediciones?'), CLAVE_EDIC = 'z18_ediciones';
  const limpiosEdic = l => (Array.isArray(l) ? l : []).filter(x => x && typeof x.clave === 'string' && x.clave.length > 0 && x.clave.length <= 80
    && typeof x.nombre === 'string' && x.nombre.length <= 60 && typeof x.descripcion === 'string' && x.descripcion.length <= 200
    && (x.foto === '' || /^p[a-z0-9]{10}$/.test(x.foto)) && (x.nombre || x.descripcion || x.foto));
  let ediciones = [], pidiendoEdic = null;
  try { ediciones = limpiosEdic(JSON.parse(localStorage.getItem(CLAVE_EDIC))); ediciones.forEach(x => x.foto && leerFoto(x.foto)); } catch (e) {}
  const avisarEdic = () => document.dispatchEvent(new CustomEvent('z18:ediciones'));
  const pedirFotoEdic = async x => {
    const r = await fetch(urlFotoNueva(x.foto), { cache: 'no-store' });
    if (!r.ok) throw new Error('foto: HTTP ' + r.status);
    const foto = (((await r.json()).fields || {}).foto || {}).stringValue || '';
    if (!FOTO_VALIDA.test(foto)) return;
    fotos[x.foto] = { v: x.fotoV, foto };
    try { localStorage.setItem(CLAVE_FOTO + x.foto, JSON.stringify(fotos[x.foto])); } catch (e) {}
    avisarEdic();
  };
  const actualizarEdic = () => pidiendoEdic || (pidiendoEdic = fetch(URL_EDIC, { cache: 'no-store' })
    .then(async r => {
      let lista = [];
      if (r.status !== 404) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const mapa = ((((await r.json()).fields || {}).items || {}).mapValue || {}).fields || {};
        lista = Object.entries(mapa).map(([clave, v]) => {
          const f = (v.mapValue || {}).fields || {}, t = k => (f[k] || {}).stringValue || '';
          return { clave, nombre: t('nombre'), descripcion: t('descripcion'), foto: t('foto'), fotoV: Number((f.fotoV || {}).integerValue) || 0 };
        });
      }
      lista = limpiosEdic(lista).sort((a, b) => (a.clave < b.clave ? -1 : 1));
      if (JSON.stringify(lista) !== JSON.stringify(ediciones)) {
        ediciones.filter(x => x.foto && !lista.some(y => y.foto === x.foto)).forEach(x => { delete fotos[x.foto]; try { localStorage.removeItem(CLAVE_FOTO + x.foto); } catch (e) {} });
        ediciones = lista;
        try { localStorage.setItem(CLAVE_EDIC, JSON.stringify(lista)); } catch (e) {}
        avisarEdic();
      }
      await Promise.all(ediciones.filter(x => x.foto && x.fotoV && (!fotos[x.foto] || fotos[x.foto].v !== x.fotoV)).map(pedirFotoEdic));
    })
    .catch(e => console.warn('[Z18 ediciones] No se pudieron leer:', e.message))
    .finally(() => { pidiendoEdic = null; }));
  const stylePromo = document.createElement('style');
  stylePromo.textContent = '.z18-franja{position:relative;background:#ffb700;color:#1a1200;padding:.55rem 2.6rem .55rem 1rem;text-align:center;font-size:.9rem;line-height:1.35}.z18-franja p{margin:0}.z18-franja button{position:absolute;right:.4rem;top:50%;transform:translateY(-50%);min-width:2.25rem;min-height:2.25rem;border:0;background:transparent;color:inherit;font-size:1.5rem;line-height:1;cursor:pointer}.z18-antes{text-decoration:line-through;opacity:.65;font-size:.72em;margin-right:.4em;font-weight:500}';
  document.head.appendChild(stylePromo);

  const css = document.createElement('style');
  css.textContent = '[data-add].z18-agotado{opacity:.55;cursor:not-allowed;filter:grayscale(1)}'
    + '.menu-card.z18-sin-stock .photo img{filter:grayscale(1);opacity:.5}';
  document.head.appendChild(css);

  // ── Actualización 13: stock por ingredientes (config/ingredientes = { items: { id: { nombre, agotado, productos: [nombres] } } }) ──
  // Si un ingrediente está agotado, todos los productos que lo usan quedan agotados, además de los marcados a mano.
  const URL_ING = URL_STOCK.replace('/config/stock?', '/config/ingredientes?'), CLAVE_ING = 'z18_ingredientes';
  let sinIng = new Map(), pidiendoIng = null;                         // nombre de producto → [ingredientes que faltan]
  const armarSinIng = lista => {
    const m = new Map();
    (Array.isArray(lista) ? lista : []).forEach(x => {
      if (!x || typeof x.nombre !== 'string' || !Array.isArray(x.productos)) return;
      x.productos.filter(p => typeof p === 'string' && p.length <= 80).slice(0, 80).forEach(p => m.set(p, [...(m.get(p) || []), x.nombre]));
    });
    return m;
  };
  try { sinIng = armarSinIng(JSON.parse(localStorage.getItem(CLAVE_ING))); } catch (e) {}
  const actualizarIng = () => pidiendoIng || (pidiendoIng = fetch(URL_ING, { cache: 'no-store' })
    .then(async r => {
      let lista = [];
      if (r.status !== 404) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const items = ((((await r.json()).fields || {}).items || {}).mapValue || {}).fields || {};
        lista = Object.values(items).map(v => (v.mapValue || {}).fields || {}).filter(f => (f.agotado || {}).booleanValue === true)
          .map(f => ({ nombre: (f.nombre || {}).stringValue || '', productos: ((((f.productos || {}).arrayValue || {}).values) || []).map(p => p.stringValue) }))
          .filter(x => x.nombre);
      }
      const nuevo = armarSinIng(lista);
      if (JSON.stringify([...nuevo]) === JSON.stringify([...sinIng])) return;
      sinIng = nuevo;
      try { localStorage.setItem(CLAVE_ING, JSON.stringify(lista)); } catch (e) {}
      pintar();
      document.dispatchEvent(new CustomEvent('z18:stock'));
    })
    .catch(e => console.warn('[Z18 ingredientes] No se pudieron leer:', e.message))        // si falla, queda lo último que se sabía
    .finally(() => { pidiendoIng = null; }));
  const agotado = nombre => agotados.has(nombre) || sinIng.has(nombre);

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

  const actualizarLocal = () => pidiendoLocal || (pidiendoLocal = fetch(URL_LOCAL, { cache: 'no-store' })
    .then(async r => {
      if (r.status === 404) manual = { modo: 'auto', hasta: 0 };
      else {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const f = (await r.json()).fields || {};
        manual = { modo: (f.modo || {}).stringValue || 'auto', hasta: Number((f.hasta || {}).integerValue) || 0 };
      }
      revisarLocal();
    })
    .catch(e => console.warn('[Z18 local] No se pudo leer si el local está abierto:', e.message))
    .finally(() => { pidiendoLocal = null; }));

  const actualizarStock = () => pidiendo || (pidiendo = fetch(URL_STOCK, { cache: 'no-store' })
    .then(async r => {
      if (r.status === 404) return aplicar([]);                    // todavía nunca se marcó nada
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const doc = await r.json();
      const valores = ((((doc.fields || {}).agotados || {}).arrayValue || {}).values) || [];
      aplicar(valores.map(v => v.stringValue).filter(s => typeof s === 'string'));
    })
    .catch(e => console.warn('[Z18 stock] No se pudo leer el stock:', e.message))
    .finally(() => { pidiendo = null; }));

  const actualizar = () => Promise.all([actualizarStock(), actualizarLocal(), actualizarCarta(), actualizarNuevos(), listaAvisos.actualizar(), listaOfertas.actualizar(), actualizarHorario(), actualizarEdic(), actualizarIng()]);

  window.Z18Stock = { agotado, actualizar, pintar, modoLocal, carta: () => carta, config: leerConfig, horario: () => horario,
                     ediciones: () => ediciones.map(x => ({ ...x, foto: x.foto && fotos[x.foto] ? fotos[x.foto].foto : '' })),
                     avisos: () => listaAvisos.lista().filter(a => !a.hasta || a.hasta > Date.now()),
                     ofertas: () => Object.fromEntries(listaOfertas.lista().filter(o => o.hasta > Date.now()).map(o => [o.nombre, { precio: o.precio, hasta: o.hasta }])),
                     nuevos: () => productos.map(p => ({ ...p, foto: fotos[p.id] ? fotos[p.id].foto : '' })) };

  const arrancar = () => {
    pintar(); actualizar();
    setInterval(() => { if (!document.hidden) actualizar(); }, CADA_MS);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) actualizar(); });
    window.addEventListener('online', actualizar);
    setInterval(revisarLocal, 15000);                              // vence solo aunque no haya internet
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar); else arrancar();
})();
