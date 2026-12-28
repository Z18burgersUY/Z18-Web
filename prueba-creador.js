'use strict';
/* ═══════════════════════ Z18 · CREÁ TU HAMBURGUESA · prueba-creador.js ═══════════════════════
   Se está probando en prueba.html. Usa el menú, los precios y el carrito de prueba-app.js y el 3D de burger3d.js.

   PRECIO: se cobra lo MÁS ALTO entre
     1) la base + lo que lleva;
     2) una de la carta a la que le falte UNA cosa (mismo precio) o DOS (se resta el promedio de las dos);
     3) el mínimo según los medallones (la más barata de la carta de ese tamaño).
   Si es idéntica a una de la carta, vale exactamente lo que la carta. Los precios de la carta y de los cuatro extras se toman en vivo (panel incluido). */
(() => {
  // ───────── ✏️ Precios que no están en la carta: se cambian acá ─────────
  const BASE = 269;                                   // pan, 1 medallón, Salsa Z y papas fritas
  const NUEVOS = { jamon: 20, muzza: 20, caram: 20, smash: 10, lechuga: 10, tomate: 10, crispy: 60, bbq: 40 };
  const EXTRA = { medallon: 'Medallón extra (100 g)', cheddar: 'Queso cheddar', huevo: 'Huevo frito', bacon: 'Bacon crocante' };   // estos se cobran como el extra de la carta
  // ───────── Ingredientes, de abajo hacia arriba: [clave, nombre, capa del 3D, máximo] ─────────
  const ING = [
    ['cheddar', 'Cheddar', 'cheddar', 2], ['muzza', 'Mozzarella', 'muzza', 1], ['jamon', 'Jamón', 'jamon', 1], ['huevo', 'Huevo frito', 'huevo', 2],
    ['smash', 'Cebolla smash', 'cebollaSmash', 1], ['caram', 'Cebolla caramelizada', 'cebolla', 1], ['bacon', 'Bacon', 'panceta', 2], ['crispy', 'Cebolla crispy', 'cebollaCrispy', 1],
    ['tomate', 'Tomate', 'tomate', 1], ['lechuga', 'Lechuga', 'lechuga', 1], ['bbq', 'Salsa BBQ', 'bbq', 1]
  ];
  const CARTA = [['Z18 Original', 1, ['bacon', 'cheddar', 'caram']], ['Clásica 18', 1, ['lechuga', 'tomate', 'cheddar', 'caram', 'huevo']], ['Smash', 2, ['cheddar', 'bacon', 'smash']],
    ['The Bunker', 2, ['cheddar', 'jamon', 'muzza', 'bacon', 'caram', 'huevo']], ['Crispy BBQ', 2, ['cheddar', 'bacon', 'crispy', 'caram', 'bbq']]];
  const BEBIDAS = [['Coca-Cola 600 ml', 'Coca-Cola 600 ml', 'coca600'], ['Coca-Cola Zero 600 ml', 'Coca-Cola 600 ml', 'coca600z'], ['Smith44 473 ml', 'Smith44 (473 ml)', 'lata']];
  const MAX_MEDALLONES = 3, MAX_NOMBRE = 24, MAX_GUARDADAS = 12, MAX_LINEA = 130;
  const K_CARRITO = 'z18-creadas', K_MIAS = 'z18-mis-burgers';
  const nombreIng = k => ING.find(x => x[0] === k)[1];

  // ───────── Datos ─────────
  // Solo letras, números y signos simples: el nombre termina dentro de la página (carrito, links compartidos)
  const limpiarNombre = t => String(t == null ? '' : t).replace(/[^\p{L}\p{N} .,!¡?¿_-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, MAX_NOMBRE).trim();
  const limpiar = c => {
    const o = c && typeof c === 'object' ? c : {}, i = {};
    ING.forEach(([k, , , max]) => { const q = Math.min(max, Math.max(0, Math.floor(Number(o.i && o.i[k])) || 0)); if (q) i[k] = q; });
    return { m: Math.min(MAX_MEDALLONES, Math.max(1, Math.floor(Number(o.m)) || 1)), i, salsa: o.salsa !== false, nombre: limpiarNombre(o.nombre), combo: !!o.combo };
  };
  const leer = (k, vacio) => { try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === 'object' ? v : vacio; } catch (e) { return vacio; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  let enCarrito = leer(K_CARRITO, {});                                // nombre del renglón → creación

  // ───────── Precio ─────────
  const valor = k => (k in EXTRA ? PRICE[EXTRA[k]] : NUEVOS[k]);
  const suma = c => BASE + (c.m - 1) * valor('medallon') + ING.reduce((s, [k]) => s + (c.i[k] || 0) * valor(k), 0);
  const minimo = m => {
    const de = n => Math.min(...CARTA.filter(x => x[1] === n).map(x => PRICE[x[0]]));
    return m <= 2 ? de(m) : de(2) + valor('medallon') * (m - 2);
  };
  const igualA = c => CARTA.find(([, m, ing]) => m === c.m && ing.every(k => c.i[k] === 1) && Object.keys(c.i).length === ing.length);
  // Devuelve { precio, suma, minimo, cartel, motivo }
  const calcular = cruda => {
    const c = limpiar(cruda), s = suma(c), min = minimo(c.m), exacta = igualA(c);
    if (exacta) return { precio: PRICE[exacta[0]], suma: s, minimo: min, motivo: 'igual', cartel: `Es igual a ${exacta[0]}: ${money(PRICE[exacta[0]])}` };
    const parecidas = CARTA.filter(([, m]) => c.m >= m).map(([n, m, ing]) => {
      const falta = ing.filter(k => !c.i[k]);
      if (falta.length > 2) return null;
      const resta = falta.length === 2 ? Math.round((valor(falta[0]) + valor(falta[1])) / 2) : 0;
      const demas = Object.keys(c.i).filter(k => !ing.includes(k) || c.i[k] > 1).length + (c.m - m);
      return { n, falta, demas, v: PRICE[n] - resta };
    }).filter(Boolean);
    const precio = Math.max(s, min, ...parecidas.map(p => p.v));
    // qué explica el precio: la parecida que manda (la más cercana si empatan)
    const manda = parecidas.filter(p => p.v === precio && p.falta.length).sort((a, b) => (a.falta.length + a.demas) - (b.falta.length + b.demas))[0];
    if (manda) {
      const sin = manda.falta.map(k => nombreIng(k).toLowerCase()).join(' ni ');
      const cartel = manda.demas ? `Se parece a ${manda.n}: se cobra ${money(precio)}`
        : manda.falta.length === 1 ? `Es ${manda.n} sin ${sin}: cuesta lo mismo, ${money(precio)}` : `Es ${manda.n} sin ${sin}: ${money(precio)}`;
      return { precio, suma: s, minimo: min, motivo: 'parecida', de: manda.n, cartel };
    }
    if (precio > s) return { precio, suma: s, minimo: min, motivo: 'minimo', cartel: `Precio mínimo de una ${['simple', 'doble', 'triple'][c.m - 1]}: ${money(precio)}` };
    return { precio, suma: s, minimo: min, motivo: 'suma', cartel: '' };
  };
  const plusCombo = () => PRICE['Combo Z18 Original'] - PRICE['Z18 Original'];
  const precioFinal = c => calcular(c).precio + (c.combo ? plusCombo() : 0);

  // ───────── Textos (carrito, mensaje y cocina) ─────────
  const partes = c => [
    `${c.m} ${c.m === 1 ? 'medallón' : 'medallones'}`,
    ...ING.filter(([k]) => c.i[k]).map(([k, n]) => `${n.toLowerCase()}${c.i[k] > 1 ? ` x${c.i[k]}` : ''}`),
    c.salsa ? 'Salsa Z' : 'SIN Salsa Z'
  ];
  const lineasDe = c => {                                              // para la cocina: renglones de 130 caracteres como máximo
    const out = [];
    partes(c).forEach(p => {
      const ult = out.length - 1;
      if (ult >= 0 && (out[ult] + ', ' + p).length <= MAX_LINEA) out[ult] += ', ' + p;
      else out.push('↳ ' + p);
    });
    return out;
  };

  // ───────── El carrito ─────────
  const firma = c => JSON.stringify([c.m, ING.map(([k]) => c.i[k] || 0), c.salsa, c.combo]);
  const claveDe = c => {
    const base = c.nombre || 'Mi burger';
    for (let k = 1; k < 100; k++) {
      const clave = `${c.combo ? 'Combo' : 'Burger'} «${k > 1 ? `${base} ${k}` : base}»`;
      if (!enCarrito[clave] || firma(enCarrito[clave]) === firma(c)) return clave;
    }
    return `Burger «${base} ${Date.now() % 100000}»`;
  };
  // app.js lo llama antes de limpiar el carrito: sin precio, el renglón de una creación se borraría
  const restaurar = () => {
    Object.entries(enCarrito).forEach(([clave, c]) => {
      if (!/^(Burger|Combo) «[\p{L}\p{N} .,!¡?¿_-]+»$/u.test(clave)) { delete enCarrito[clave]; return; }
      enCarrito[clave] = limpiar(c);
      PRICE[clave] = precioFinal(enCarrito[clave]);
    });
  };
  const de = n => (Object.prototype.hasOwnProperty.call(enCarrito, n) ? enCarrito[n] : null);
  const agotada = n => {
    const c = de(n);
    if (!c) return false;
    return Object.entries(EXTRA).some(([k, prod]) => (k === 'medallon' ? c.m > 1 : c.i[k]) && sinStock(prod));
  };
  window.Z18Creador = {
    restaurar, calcular, precioFinal, limpiar,
    es: n => !!de(n),
    esCombo: n => !!(de(n) && de(n).combo),
    agotada,
    texto: n => (de(n) ? partes(de(n)).join(', ') : ''),
    lineas: n => (de(n) ? lineasDe(de(n)) : [])
  };

  // ───────── La ventana ─────────
  const iniciar = () => {
    const grilla = document.getElementById('burgersGrid');
    if (!grilla) return;
    let c = limpiar({}), q = 1, bebida = '', visor = null, turno = 0, separada = false, fallo3d = false;

    const entrada = document.createElement('button');
    entrada.type = 'button'; entrada.className = 'cr-entrada';
    entrada.innerHTML = '<span class="cr-ico" aria-hidden="true">🍔</span><span><b>Creá tu hamburguesa</b><small>Armala a tu gusto, mirala en 3D y ponele nombre</small></span><em>Probar</em>';
    grilla.before(entrada);

    const dlg = document.createElement('dialog');
    dlg.id = 'creador'; dlg.setAttribute('aria-labelledby', 'crTitulo');
    dlg.innerHTML = `
      <div class="ficha-caja">
        <div class="ficha-escena" data-modo="cargando">
          <div class="ficha-3d" tabindex="0" role="img" aria-label="Modelo 3D ilustrativo de tu hamburguesa. Con las flechas se gira."></div>
          <p class="ficha-cargando" role="status">Armando tu hamburguesa…</p>
          <p class="ficha-pista" aria-hidden="true">Arrastrá para girarla</p>
          <div class="ficha-vistas"><button type="button" data-cr="capas" aria-pressed="false">Separar capas</button></div>
          <p class="ficha-aviso">Modelo ilustrativo</p>
        </div>
        <div class="ficha-lado">
          <div class="ficha-scroll">
            <div class="ficha-cab"><h3 id="crTitulo" tabindex="-1" autofocus>Creá tu hamburguesa</h3><span class="price-tag" id="crPrecio"></span></div>
            <p class="cr-cartel" id="crCartel" role="status"></p>
            <fieldset class="ficha-grupo"><legend>Empezá desde <small>o armala de cero</small></legend><div id="crDesde"></div></fieldset>
            <fieldset class="ficha-grupo"><legend>Medallones <small>100 g cada uno</small></legend><div id="crMed"></div></fieldset>
            <fieldset class="ficha-grupo"><legend>Ingredientes <small>tocá para poner o sacar</small></legend><div id="crIng"></div></fieldset>
            <fieldset class="ficha-grupo"><legend>¿Sola o en combo? <small>las dos traen papas</small></legend><div id="crTipo"></div></fieldset>
            <fieldset class="ficha-grupo ficha-bebida" id="crBebidaGrupo" hidden><legend>Bebida <small>elegí una</small></legend><div id="crBebida"></div></fieldset>
            <label class="ficha-nota"><span>Ponele nombre</span>
              <span class="cr-fila"><input id="crNombre" type="text" maxlength="${MAX_NOMBRE}" placeholder="Ej.: La Bestia" autocomplete="off"><button type="button" class="btn-ghost" data-cr="guardar">Guardar</button></span></label>
            <div id="crMiasBox" hidden><p class="cr-sub">Mis hamburguesas</p><ul id="crMias" class="cr-mias"></ul></div>
            <label class="ficha-nota"><span>¿Algo más para la cocina? (opcional)</span><input id="crNota" type="text" maxlength="60" placeholder="Ej.: la carne bien cocida" autocomplete="off"></label>
            <details class="cr-det"><summary>Ver la cuenta</summary><ul id="crCuenta"></ul></details>
            <details class="cr-det"><summary>Así le llega a la cocina</summary><pre id="crCocina"></pre></details>
          </div>
          <div class="ficha-pie">
            <div class="paso"><button type="button" class="qty" data-cr="menos" aria-label="Una menos">−</button><b id="crQ" aria-live="polite">1</b><button type="button" class="qty" data-cr="mas" aria-label="Una más">+</button></div>
            <button type="button" class="btn-fire ficha-agregar" data-cr="agregar"></button>
          </div>
        </div>
        <button type="button" class="ficha-cerrar" data-cr="cerrar" aria-label="Cerrar">✕</button>
      </div>`;
    document.body.append(dlg);
    const en = s => dlg.querySelector(s), escena = en('.ficha-escena'), caja3d = en('.ficha-3d');
    const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sin = k => sinStock(EXTRA[k] || '');

    const chip = (datos, texto, extra, puesto, apagado) => {
      const b = document.createElement('button'), s = document.createElement('span');
      b.type = 'button'; b.className = 'ficha-chip ficha-opcion'; s.textContent = texto; b.append(s);
      if (extra) { const e = document.createElement('b'); e.textContent = extra; b.append(e); }
      Object.assign(b.dataset, datos);
      b.setAttribute('aria-pressed', String(!!puesto)); b.disabled = !!apagado;
      return b;
    };

    const capas = () => {
      const l = [{ id: 'pan-abajo', tipo: 'panAbajo', nombre: 'Pan' }];
      if (c.salsa) l.push({ id: 'salsaZ', tipo: 'salsaZ', nombre: 'Salsa Z' });
      for (let k = 0; k < c.m; k++) {
        l.push({ id: 'carne-' + k, tipo: 'carne', nombre: 'Medallón' });
        if (c.i.cheddar) l.push({ id: 'cheddar-' + k, tipo: 'cheddar', nombre: 'Cheddar' });
      }
      if (c.i.cheddar > 1) l.push({ id: 'cheddar-doble', tipo: 'cheddar', nombre: 'Cheddar extra' });
      ING.filter(([k]) => k !== 'cheddar').forEach(([k, n, tipo]) => { for (let u = 0; u < (c.i[k] || 0); u++) l.push({ id: `${k}-${u}`, tipo, nombre: n }); });
      l.push({ id: 'pan-arriba', tipo: 'panArriba', nombre: 'Pan' });
      return l;
    };
    const dibujar3d = () => { if (visor) visor.poner(capas()); };

    const sinTresD = () => { fallo3d = true; if (visor) { visor.destruir(); visor = null; } escena.dataset.modo = 'foto'; en('.ficha-pista').textContent = ''; en('[data-cr="capas"]').hidden = true; en('.ficha-aviso').textContent = 'Este celular no puede mostrar el 3D: igual podés armarla'; };
    const bajar3D = () => window.Z18Burger3D ? Promise.resolve() : new Promise((si, no) => {
      const s = document.createElement('script'); s.src = 'burger3d.js';
      s.onload = () => (window.Z18Burger3D ? si() : no(new Error('burger3d.js vacío')));
      s.onerror = () => { s.remove(); no(new Error('no se pudo bajar burger3d.js')); };
      document.head.append(s);
    });
    const armar = async () => {
      const mio = ++turno;
      try {
        await bajar3D();
        await new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));
        if (mio !== turno || !dlg.open) return;
        visor = window.Z18Burger3D.crear(caja3d, { quieto: quieto(), alPerder: sinTresD });
        visor.poner(capas()); ponerBebida();
        escena.dataset.modo = '3d';
      } catch (e) { console.warn('Z18 · sin 3D:', e && e.message); if (mio === turno && dlg.open) sinTresD(); }
    };
    const ponerBebida = () => { if (visor && visor.bebida) { const b = BEBIDAS.find(x => x[0] === bebida); visor.bebida(c.combo && b ? b[2] : ''); } };

    // Lo agotado no se puede elegir (y si estaba puesto, se saca)
    const sacarAgotados = () => {
      const fuera = [];
      ['cheddar', 'huevo', 'bacon'].forEach(k => { if (c.i[k] && sin(k)) { delete c.i[k]; fuera.push(nombreIng(k)); } });
      if (c.m > 1 && sin('medallon')) { c.m = 1; fuera.push('medallón extra'); }
      return fuera;
    };

    const pintar = () => {
      const fuera = sacarAgotados(), r = calcular(c), p = precioFinal(c);
      en('#crPrecio').textContent = money(p);
      en('#crCartel').textContent = fuera.length ? `Hoy no hay ${fuera.join(' ni ').toLowerCase()}. ${r.cartel}` : r.cartel;
      const exacta = igualA(c);
      en('#crDesde').replaceChildren(
        chip({ desde: '' }, 'De cero', '', false),
        ...CARTA.map(([n]) => chip({ desde: n }, n, money(PRICE[n]), !!exacta && exacta[0] === n)));
      en('#crMed').replaceChildren(...[1, 2, 3].map(m => chip({ med: m }, String(m), m === 1 ? '' : `+${money((m - 1) * valor('medallon'))}`, c.m === m, m > 1 && sin('medallon'))));
      en('#crIng').replaceChildren(
        ...ING.map(([k, n, , max]) => {
          const n2 = c.i[k] || 0, no = k in EXTRA && sin(k);
          return chip({ ing: k }, n2 > 1 ? `${n} x${n2}` : n, no ? 'agotado' : `+${money(valor(k))}${max > 1 && n2 === 1 ? ' · tocá para doble' : ''}`, n2 > 0, no);
        }),
        chip({ salsa: '1' }, 'Salsa Z', 'sin cargo', c.salsa));
      en('#crTipo').replaceChildren(chip({ tipo: 'sola' }, 'Sola', '', !c.combo), chip({ tipo: 'combo' }, 'Combo', `+${money(plusCombo())} con bebida`, c.combo));
      en('#crBebidaGrupo').hidden = !c.combo;
      en('#crBebida').replaceChildren(...BEBIDAS.map(([b, prod]) => { const no = sinStock(prod); if (no && bebida === b) bebida = ''; return chip({ beb: b }, b, no ? 'agotada' : '', bebida === b, no); }));
      // la cuenta
      const fila = (t, v) => { const li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('b'); a.textContent = t; b.textContent = v; li.append(a, b); return li; };
      const cuenta = [fila('Base: pan, 1 medallón, Salsa Z y papas', money(BASE))];
      if (c.m > 1) cuenta.push(fila(`${c.m - 1} medallón extra`, money((c.m - 1) * valor('medallon'))));
      ING.forEach(([k, n]) => { if (c.i[k]) cuenta.push(fila(c.i[k] > 1 ? `${n} x${c.i[k]}` : n, money(c.i[k] * valor(k)))); });
      cuenta.push(fila('Suma', money(r.suma)));
      if (r.precio !== r.suma) cuenta.push(fila(r.motivo === 'minimo' ? 'Ajuste por precio mínimo' : `Ajuste: precio de ${r.de || 'la carta'}`, `${r.precio > r.suma ? '+' : '−'}${money(Math.abs(r.precio - r.suma))}`));
      if (c.combo) cuenta.push(fila('Combo: bebida', `+${money(plusCombo())}`));
      cuenta.push(fila('Total', money(p)));
      en('#crCuenta').replaceChildren(...cuenta);
      en('#crCocina').textContent = [`1 x ${c.combo ? 'Combo' : 'Burger'} «${limpiarNombre(en('#crNombre').value) || 'Mi burger'}»`, ...lineasDe(c), c.combo && bebida ? `bebida: ${bebida}` : ''].filter(Boolean).join('\n');
      en('#crQ').textContent = q;
      const b = en('[data-cr="agregar"]');
      b.textContent = c.combo && !bebida ? `Elegí la bebida · ${money(q * p)}` : `Agregar · ${money(q * p)}`;
      pintarMias();
    };

    // ───────── Mis hamburguesas ─────────
    const mias = () => (Array.isArray(leer(K_MIAS, [])) ? leer(K_MIAS, []) : []).map(limpiar).filter(x => x.nombre);
    const pintarMias = () => {
      const lista = mias();
      en('#crMiasBox').hidden = !lista.length;
      en('#crMias').replaceChildren(...lista.map((x, k) => {
        const li = document.createElement('li'), datos = document.createElement('span'), n = document.createElement('b'), s = document.createElement('small');
        n.textContent = x.nombre; s.textContent = `${money(calcular(x).precio)} · ${partes(x).join(', ')}`; datos.append(n, s); li.append(datos);
        [['usar', 'Usar'], ['compartir', 'Compartir'], ['borrar', 'Borrar']].forEach(([a, t]) => {
          const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.dataset.mia = a; b.dataset.k = k; b.setAttribute('aria-label', `${t} ${x.nombre}`); li.append(b);
        });
        return li;
      }));
    };
    const enlaceDe = x => `${location.origin}${location.pathname}#burger=${x.m}~${ING.map(([k]) => x.i[k] || 0).join('')}~${x.salsa ? 1 : 0}~${encodeURIComponent(x.nombre)}`;
    const desdeEnlace = h => {
      const m = /^#burger=([1-3])~([0-2]{11})~([01])~([^~]{0,200})$/.exec(h);
      if (!m) return null;
      let nombre = ''; try { nombre = decodeURIComponent(m[4]); } catch (e) {}
      return limpiar({ m: +m[1], i: Object.fromEntries(ING.map(([k], j) => [k, +m[2][j]])), salsa: m[3] === '1', nombre });
    };
    const compartir = async x => {
      const url = enlaceDe(x), texto = `Mirá mi hamburguesa «${x.nombre}» de Z18`;
      try {
        if (navigator.share) return await navigator.share({ title: x.nombre, text: texto, url });
        await navigator.clipboard.writeText(url); toast('Link copiado. Pegalo donde quieras.', 2600);
      } catch (e) { if (!e || e.name !== 'AbortError') window.prompt('Copiá este link:', url); }
    };

    const abrir = inicial => {
      if (!dlg.showModal || dlg.open) return;
      c = limpiar(inicial || {}); q = 1; bebida = ''; separada = false; fallo3d = false;
      en('#crNombre').value = c.nombre; en('#crNota').value = '';
      escena.classList.remove('separada', 'tocada', 'sin-3d'); escena.dataset.modo = 'cargando';
      en('[data-cr="capas"]').hidden = false; en('[data-cr="capas"]').textContent = 'Separar capas'; en('[data-cr="capas"]').setAttribute('aria-pressed', 'false');
      en('.ficha-pista').textContent = 'Arrastrá para girarla'; en('.ficha-aviso').textContent = 'Modelo ilustrativo';
      pintar();
      dlg.showModal();
      en('.ficha-scroll').scrollTop = 0;
      document.body.style.overflow = 'hidden';
      armar();
    };
    entrada.addEventListener('click', () => abrir());
    dlg.addEventListener('close', () => { turno++; if (visor) { visor.destruir(); visor = null; } document.body.style.overflow = ''; });
    en('#crNombre').addEventListener('input', () => pintar());
    caja3d.addEventListener('pointerdown', () => escena.classList.add('tocada'));
    caja3d.addEventListener('keydown', e => { if (visor && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); visor.girar(e.key === 'ArrowLeft' ? -.35 : .35); } });

    dlg.addEventListener('click', e => {
      if (e.target === dlg) return dlg.close();
      const b = e.target.closest('button');
      if (!b || b.disabled) return;
      const d = b.dataset;
      let cambio3d = false;
      if (d.desde !== undefined) {
        const m = CARTA.find(x => x[0] === d.desde);
        c = limpiar({ m: m ? m[1] : 1, i: Object.fromEntries((m ? m[2] : []).map(k => [k, 1])), salsa: true, nombre: en('#crNombre').value, combo: c.combo }); cambio3d = true;
      } else if (d.med) { c.m = +d.med; cambio3d = true; }
      else if (d.ing) {
        const max = ING.find(x => x[0] === d.ing)[3], n = ((c.i[d.ing] || 0) + 1) % (max + 1);
        if (n) c.i[d.ing] = n; else delete c.i[d.ing];
        cambio3d = true;
      } else if (d.salsa) { c.salsa = !c.salsa; cambio3d = true; }
      else if (d.tipo) { c.combo = d.tipo === 'combo'; pintar(); ponerBebida(); return; }
      else if (d.beb) { bebida = d.beb; pintar(); ponerBebida(); return; }
      else if (d.mia) {
        const lista = mias(), x = lista[+d.k];
        if (!x) return;
        if (d.mia === 'usar') { c = limpiar({ ...x, combo: c.combo }); en('#crNombre').value = x.nombre; cambio3d = true; en('.ficha-scroll').scrollTop = 0; }
        else if (d.mia === 'compartir') return compartir(x);
        else { if (!window.confirm(`¿Borrar «${x.nombre}»?`)) return; lista.splice(+d.k, 1); guardar(K_MIAS, lista); return pintar(); }
      }
      else if (d.cr === 'cerrar') return dlg.close();
      else if (d.cr === 'menos' || d.cr === 'mas') { q = Math.min(9, Math.max(1, q + (d.cr === 'mas' ? 1 : -1))); return pintar(); }
      else if (d.cr === 'capas') {
        separada = !separada; escena.classList.toggle('separada', separada); b.setAttribute('aria-pressed', String(separada)); b.textContent = separada ? 'Juntar capas' : 'Separar capas';
        if (visor) visor.separar(separada);
        return;
      } else if (d.cr === 'guardar') {
        const nombre = limpiarNombre(en('#crNombre').value);
        if (!nombre) { toast('Ponele un nombre para guardarla.'); en('#crNombre').focus(); return; }
        const lista = mias().filter(x => x.nombre.toLowerCase() !== nombre.toLowerCase());
        lista.unshift(limpiar({ ...c, nombre, combo: false }));
        guardar(K_MIAS, lista.slice(0, MAX_GUARDADAS));
        toast(`Guardada: «${nombre}»`); return pintar();
      } else if (d.cr === 'agregar') {
        if (c.combo && !bebida) { const g = en('#crBebidaGrupo'); g.classList.remove('falta'); void g.offsetWidth; g.classList.add('falta'); return g.scrollIntoView({ block: 'center', behavior: quieto() ? 'auto' : 'smooth' }); }
        c.nombre = limpiarNombre(en('#crNombre').value);
        const clave = claveDe(c), nota = en('#crNota').value.replace(/\s+/g, ' ').trim();
        enCarrito[clave] = limpiar(c);
        guardar(K_CARRITO, Object.fromEntries(Object.entries(enCarrito).slice(-40)));
        PRICE[clave] = precioFinal(c);
        cart[clave] = (cart[clave] || 0) + q;
        if (nota || c.combo) for (let k = 0; k < q; k++) detalles.push({ base: clave, extras: [], en: [], sin: [], nota, pz: 0, incluye: [], faltan: 0, bebida: c.combo ? bebida : '' });
        dlg.close(); vibrate(); renderCart();
        toast(`Agregado: ${q > 1 ? q + ' x ' : ''}${clave}`);
        const cb = document.getElementById('cartBtn'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
        return;
      }
      vibrate(30);
      pintar();
      if (cambio3d) dibujar3d();
    });
    document.addEventListener('z18:stock', () => setTimeout(() => { if (dlg.open) { pintar(); dibujar3d(); } }, 0));
    document.addEventListener('z18:carta', () => setTimeout(() => { if (dlg.open) pintar(); }, 0));

    // un link compartido abre directo esa hamburguesa
    const delLink = () => { const x = desdeEnlace(location.hash); if (x) abrir(x); };
    window.addEventListener('hashchange', delLink);
    delLink();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
