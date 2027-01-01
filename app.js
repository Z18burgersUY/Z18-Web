/* ================= 1) DATOS: editá acá precios, textos y fotos ================= */
const WA = '59892061753'; // +598 92 061 753
const CONTACT = 'z18.burgers.uy@gmail.com'; // correo oficial de contacto y soporte

// Fotos de stock (Unsplash). Para usar tus renders: poné una ruta o URL completa, p. ej. IMG.bacon = 'img/original.jpg'
// Las fotos reales de Z18 valen 'foto:nombre': cada una está en su propio archivo, fotos/<nombre>.js (Base64), y se pide sola cuando hace falta (ver «FOTOS DE Z18», más abajo).
const IMG = {
  // Fotos reales de Z18: papas y pizzas del menú y de las Recompensas Z. La clave es el nombre del archivo sin extensión.
  'papas-cheddar': 'foto:papas-cheddar',
  'papas-comunes': 'foto:papas-comunes',
  'pizzeta-muzza': 'foto:pizzeta-muzza',
  'pizzeta-salsa': 'foto:pizzeta-salsa',
  // Foto de los 9 nuggets de pollo (Z-Junior Nuggets).
  nuggets: 'foto:nuggets',
  // Fotos de stock (Unsplash), sólo para lo que todavía no tiene foto propia
  potato: '1716042998725-0e0b957b9d99', pizzaSalsa: '1594007654729-407eedc4be65', pizzaMuzza: '1597715469889-dd75fe4a1765',
  coca600: './coca-600.webp', coca15: './coca-15.webp', smith44: './smith44.webp', cola: '1624552184280-9e9631bbeee9', beer: '1636391945755-4e260dd880cb',
  // Fotos reales de Z18
  clasica: 'foto:clasica',
  z18: 'foto:z18',
  crispy: 'foto:crispy',
  napo2: 'foto:napo2',
  bunker: 'foto:bunker',
  napo1: 'foto:napo1',
  salchipapa: 'foto:salchipapa',
  smash: 'foto:smash',
  // Milanesa XL con cheddar y panceta (recorte de la foto del menú impreso de Milanesas al plato)
  'milanesa-cheddar': 'foto:milanesa-cheddar'
};
const NAV = [['burgers', 'Burgers'], ['combos', 'Combos'], ['milanesas', 'Milanesas'], ['pizzetas', 'Pizzetas'],
             ['reclutas', 'Reclutas'], ['minutas', 'Minutas'], ['bebidas', 'Bebidas y Extras'], ['info', 'Info']];
const MENU = {
  burgers: [
    { n: 'Z18 Original', p: 369, im: 'z18', d: 'Res (100 g), bacon crocante, queso cheddar fundido, cebolla caramelizada y Salsa Z.' },
    { n: 'Clásica 18', p: 379, im: 'clasica', d: 'Res (100 g), lechuga fresca, tomate, queso cheddar fundido, cebolla caramelizada, huevo frito y Salsa Z.' },
    { n: 'Smash', p: 419, im: 'smash', d: 'Doble medallón de res (2 x 100 g) estilo smash, queso cheddar fundido, bacon crocante, cebolla smash y Salsa Z.' },
    { n: 'The Bunker', p: 499, im: 'bunker', d: 'Doble medallón de res (2 x 100 g), queso cheddar, jamón, mozzarella, bacon crocante, cebolla caramelizada, huevo frito y Salsa Z.' },
    { n: 'Crispy BBQ', p: 529, im: 'crispy', tag: '¡NUEVO!', hot: 1, d: 'Doble medallón de res (2 x 100 g), queso cheddar fundido, panceta crocante, cebolla crispy, cebolla caramelizada, salsa BBQ y Salsa Z.' }
  ],
  combos: [
    { n: 'Combo Z18 Original', p: 445, im: 'z18', d: 'Hamburguesa + papas + bebidas' },
    { n: 'Combo Clásica 18', p: 455, im: 'clasica', d: 'Hamburguesa + papas + bebidas' },
    { n: 'Combo Smash', p: 495, im: 'smash', d: 'Hamburguesa + papas + bebidas' },
    { n: 'Combo The Bunker', p: 575, im: 'bunker', d: 'Hamburguesa + papas + bebidas' },
    { n: 'Combo Crispy BBQ', p: 605, im: 'crispy', d: 'Hamburguesa + papas + bebidas' },
    { n: 'Combo Salchipapa Z18', p: 466, im: 'salchipapa', d: 'Con bebida' }
  ],
  milas: [   // Milanesas al plato (todas XL, todas con papas fritas)
    { n: 'Napolitana al plato con papas fritas', p: 520, im: 'napo1', d: 'Milanesa XL con salsa, jamón, mozzarella y papas fritas.' },
    { n: 'Napolitana al plato para 2 personas', p: 990, im: 'napo2', d: 'Milanesas XL para 2 personas con salsa, jamón, mozzarella y papas fritas.' },
    { n: 'Milanesa al plato con cheddar y panceta', p: 520, im: 'milanesa-cheddar', tag: '¡NUEVO!', d: 'Milanesa XL con cheddar, panceta crocante y papas fritas.' },
    { n: 'Milanesa para 2 con cheddar y panceta', p: 990, im: 'milanesa-cheddar', d: 'Milanesas XL para 2 personas con cheddar, panceta crocante y papas fritas.' }
  ],
  pizzas: [
    { n: 'Pizza al molde (sólo salsa)', p: 300, im: 'pizzeta-salsa', d: 'Pizza al molde media masa, salsa estilo casera, horneada casera.' },
    { n: 'Pizza al molde con muzzarella', p: 370, im: 'pizzeta-muzza', d: 'Pizza al molde media masa, salsa estilo casera, horneada casera.' }
  ],
  promos: [
    { n: 'Súper Promo Pizzeta', p: 730, im: 'pizzaMuzza', tag: 'SÚPER PROMO', hot: 1, d: '1 pizzeta con muzzarella + 3 gustos (de la lista de gustos) + 1 Coca-Cola 1,5 L.' },
    { n: 'Súper Promo Dupla', p: 790, im: 'pizzaSalsa', tag: 'SÚPER PROMO', hot: 1, d: '2 pizzetas al molde con muzzarella + Coca-Cola 1,5 L ó 2 Smith44 (473 ml).' }
  ],
  gustos: ['Extra muzzarella', 'Aceitunas verdes', 'Jamón cocido', 'Panceta ahumada', 'Huevo frito (4 unidades)', 'Cebolla caramelizada', 'Morrón asado', 'Papas fritas'],
  kids: [
    { n: 'Z-Junior Burger', p: 299, im: 'z18', d: 'Medallón 100 g, cheddar y Salsa Z.' },
    { n: 'Z-Junior Nuggets', p: 289, im: 'nuggets', d: '9 nuggets de pollo crujientes.' }
  ],
  minutas: [
    { n: 'Papas fritas', p: 180, im: 'papas-comunes' },
    { n: 'Papas con cheddar y bacon', p: 230, im: 'papas-cheddar' },
    { n: 'Salchipapa Z18', p: 390, im: 'salchipapa', hot: 1, d: 'Papas fritas con pancho picado, bacon crocante, queso cheddar fundido y huevo frito.' }
  ],
  drinks: [
    { n: 'Coca-Cola 600 ml', p: 90, im: 'coca600' },
    { n: 'Coca-Cola 1.5 L', p: 180, im: 'coca15' },
    { n: 'Smith44 (473 ml)', p: 90, im: 'smith44' }
  ],
  extras: [['Medallón extra (100 g)', 60], ['Huevo frito', 30], ['Bacon crocante', 40], ['Queso cheddar', 40]]
};

// ✏️ Fotos que se piden APENAS se dibuja el menú, aunque todavía no se vean: son secciones de MENU (milas = Milanesas al plato, promos = Súper Promos).
// Las de todas las demás secciones se piden solas cuando se acercan a la pantalla. Con [] todo se pide al hacer scroll (la entrada más liviana posible). Ver «CARGA DE FOTOS».
const FOTOS_AL_ENTRAR = ['milas', 'promos'];

/* ================= 2) UTILIDADES ================= */
const $ = id => document.getElementById(id);
const money = n => '$' + n.toLocaleString('es-UY');
const escHtml = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));   // texto que viene de datos (no de nosotros) y va dentro de un innerHTML
// Íconos: SVG inline (el sprite <symbol id="i-…"> está al comienzo del <body> en index.html). Reemplaza a FontAwesome.
//   ico('fire', 'text-fire')  →  <svg class="ico text-fire" viewBox="…"><use href="#i-fire"/></svg>   (los de estilo "regular" terminan en -r: 'eye-r')
const ICO_VB = {};
const ico = (name, cls = '') => {
  const vb = ICO_VB[name] || (ICO_VB[name] = (document.getElementById('i-' + name) || { getAttribute: () => '0 0 512 512' }).getAttribute('viewBox'));
  return `<svg class="ico${cls ? ' ' + cls : ''}" viewBox="${vb}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;
};
const waRaw = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;                       // enlace con mensaje codificado
const wa = t => waRaw('¡Hola Z18! ' + (t ? 'Quiero consultar por: ' + t : 'Quiero hacer un pedido.'));
const PRICE = {};                                                                              // nombre → precio (se completa al renderizar)
const HIST_INICIAL = 3, HIST_PASO = 3;                                                          // historial de pedidos: al principio se ven 3 y cada «Ver más» suma 3 más
const MAX_FAV_PEDIDOS = 5;                                                                      // pedidos favoritos (⭐ del historial): cuántos se pueden fijar a la vez
let favoriteBurger = '', paymentMethod = '', kitchenNotes = '', userOrders = [], histVisibles = HIST_INICIAL, prefsDirty = false, puntosZ = 0;   // perfil del cliente (se carga de Firestore al iniciar sesión)
let perfilListo = false;                                                                        // true cuando ya llegaron de Firestore los datos de la cuenta (los avisos personales de la campanita esperan a eso)
let lifetimeZ = 0, bono500Z = false, misionesZ = {};                                        // Puntos Z acumulados de toda la vida (no bajan al canjear), si ya cobró el bono de los 500 y el estado de sus misiones
let user = null;   // sesión: { name, email, phone, avatar, uid, esLeyenda } se guarda en este dispositivo (nunca la contraseña); { misiones, historial } viven solo en memoria (ver «PUNTOS Z»)
const PANELS = ['cart', 'overlay', 'avisos', 'avisosOverlay', 'auth', 'authOverlay', 'upsell', 'upsellOverlay', 'misionModal', 'misionOverlay', 'clearModal', 'clearOverlay'];
// Deja inerte (sin foco ni clics) el resto de la página mientras hay un panel abierto
const lock = open => [...document.body.children].forEach(el => { if (!PANELS.includes(el.id) && el.tagName !== 'SCRIPT') el.inert = open; });
const key = (n, p) => (PRICE[n] = p, encodeURIComponent(n));

/* ---------- FOTOS DE Z18 ----------
   Las 14 fotos reales pesan ~2 MB en Base64. Si fueran parte de app.js, el menú esperaría a que bajen TODAS antes de dibujarse (y cada cambio de precio obligaría a bajarlas de nuevo).
   Por eso cada una vive en su propio archivo, fotos/<nombre>.js, y se pide SOLA, recién cuando hace falta (ver «CARGA DE FOTOS», más abajo):
   · IMG['clasica'] vale 'foto:clasica' → hasta que llega fotos/clasica.js, imgUrl() devuelve un GIF transparente de 1×1 con el nombre de la foto después del «#»: la tarjeta muestra su fondo
     y ocupa el mismo lugar de siempre (sin saltos de diseño), y photo() no necesita saber nada.
   · fotos/clasica.js hace window.Z18_FOTOS['clasica'] = 'data:image/webp;base64,…'; al llegar, pintarFoto() cambia ese GIF por la foto real en cada <img> que lo esperaba
     (las que se dibujen después ya salen con su foto). El <img> queda igual que si la foto hubiera estado desde el principio.
   · ¿Dónde se busca? Primero en la carpeta fotos/ y, si ahí no está, SUELTA en la raíz del sitio (fotos/clasica.js o clasica.js): así también anda un repositorio sin carpetas (como el logo, que se
     busca en assets/ y, si no, en la raíz). Si no está en ninguno de los dos lugares, o no hay conexión: el menú funciona igual, sin esa foto, y la consola dice qué URLs probó. */
const FOTO_PENDIENTE = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';   // GIF transparente de 1×1: el src de una foto de fotos/ que todavía no llegó
const fotoDe = k => { const v = IMG[k]; return typeof v === 'string' && v.startsWith('foto:') ? v.slice(5) : ''; };   // 'clasica' → 'clasica'; '' si no es una foto de fotos/
const hayFoto = f => { const o = window.Z18_FOTOS; return o && typeof o[f] === 'string' ? o[f] : ''; };            // ya llegó → 'data:image/webp;base64,…' (si el archivo estaba puesto antes de app.js, desde el primer dibujo); si no, ''
const imgUrl = k => {
  const f = fotoDe(k);
  if (f) return hayFoto(f) || `${FOTO_PENDIENTE}#${f}`;                             // todavía no llegó su archivo: el GIF, con su nombre
  const v = IMG[k] || k || '';
  return /^(https?:)?\/|^\.|^data:/.test(v) ? v : `https://images.unsplash.com/photo-${v}?auto=format&fit=crop&w=800&q=75`;
};

/* ── RELOJ DE MONTEVIDEO ──────────────────────────────────────────────────────────────────────────────────────────────
   Todo lo que depende del día o de la hora cuenta con ESTE reloj: las semanas de las misiones, los avisos de la campanita y el indicador Abierto / Cerrado
   del local. Es la hora de Montevideo (UTC-3 todo el año: Uruguay no tiene horario de verano) y NO depende de la zona horaria del celular.
   Semanas de Z18: de lunes 00:00 a domingo 24:00. La semana 0 empieza el lunes 1/1/2024 y cada una dura 7 días. Las reglas de Firestore (semanaVigente en
   firestore.rules) hacen LA MISMA cuenta con el reloj del servidor: si cambiás estas constantes, cambialas también ahí. */
const SEMANA_0_MS = 1704078000000, SEMANA_MS = 604800000;              // lunes 1/1/2024 00:00 (Montevideo) y 7 días, en milisegundos
const semanaDe = ms => Math.floor((ms - SEMANA_0_MS) / SEMANA_MS);     // número de la semana en que cae el instante `ms`
const lunesDe = sem => SEMANA_0_MS + sem * SEMANA_MS;                  // instante del lunes 00:00 en que EMPIEZA la semana `sem`
const DIA_MS = 86400000, DIA = { lun: 0, mar: 1, mie: 2, jue: 3, vie: 4, sab: 5, dom: 6 };
const diaDeSemana = ms => Math.floor((ms - lunesDe(semanaDe(ms))) / DIA_MS);   // 0 = lunes … 6 = domingo, en hora de Montevideo (no depende de la zona del celular)
const medianoche = ms => SEMANA_0_MS + Math.floor((ms - SEMANA_0_MS) / DIA_MS) * DIA_MS;   // instante de las 00:00 (Montevideo) del día en que cae `ms`
const fechaCorta = ms => { const d = new Date(ms - 3 * 3600000); return `${d.getUTCDate()}/${d.getUTCMonth() + 1}`; };   // día/mes en hora de Montevideo (no depende de la zona del celular)
const hhmm = min => `${String(Math.floor(min / 60) % 24).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;       // minutos desde las 00:00 → «20:00» (1440 → «00:00»)
// Temporizador para «el día que viene»: corre `fn` 1 s después de que pasen `ms` milisegundos (setTimeout no admite más de ~24 días: si falta más, se acota y se vuelve a calcular)
const alCabo = (fn, ms) => setTimeout(fn, Math.min(Math.max(ms, 0) + 1000, 2147483647));

/* ── HORARIO DEL LOCAL · indicador «Abierto / Cerrado» de la cabecera ──────────────────────────────────────────────────
   ✏️ HORARIO es la ÚNICA tabla que hay que editar: el indicador lee de acá. Tiene que decir lo mismo que «Nuestros horarios» del pie (index.html, sección #info) y que los datos para Google (bloque JSON-LD del <head>):
   si cambiás uno, cambiá el otro (test_horario.py lo comprueba). Los días que no figuran (lunes y martes) están cerrados.
      dias    → 'lun' 'mar' 'mie' 'jue' 'vie' 'sab' 'dom'      abre / cierra → 'HH:MM' en hora de Montevideo; '24:00' = medianoche; un turno puede pasar de
      la medianoche ('26:00' = 02:00 de la madrugada siguiente). Un mismo día puede tener varios turnos (dos filas con ese día).
   El indicador se actualiza solo: un único temporizador apunta al próximo cambio (abre, «cierra pronto», cierra, medianoche) y se recalcula al volver a la pestaña. */
const HORARIO = [
  { dias: ['dom', 'mie', 'jue'], abre: '20:00', cierra: '23:00' },
  { dias: ['vie', 'sab'],        abre: '20:00', cierra: '24:00' }
];
const PRONTO_MIN = 30;                                                 // en la última media hora el indicador pasa a «Cerramos pronto»
const TURNOS = Array.from({ length: 7 }, () => []);                    // por día de la semana (0 = lunes): [[abre, cierra], …] en minutos desde las 00:00
const horaAMin = h => { const m = /^(\d{1,2}):([0-5]\d)$/.exec(h); return m ? +m[1] * 60 + +m[2] : NaN; };   // 'HH:MM' → minutos desde las 00:00 (NaN si está mal escrita)
if (!Array.isArray(HORARIO)) console.error('[Z18] HORARIO tiene que ser una lista de filas { dias, abre, cierra }');
else HORARIO.forEach(fila => {                                         // una fila mal escrita no rompe la web: se ignora (o se ignora ese día) y la consola lo cuenta
  const { dias, abre, cierra } = fila || {}, a = horaAMin(abre), c = horaAMin(cierra);
  if (!Array.isArray(dias) || !dias.length || !(a < 1440 && a < c && c <= 2880)) return console.error('[Z18] HORARIO: fila ignorada (dias es una lista; abre y cierra son «HH:MM», abre antes de cierra, hasta «48:00»):', fila);
  dias.forEach(d => Number.isInteger(DIA[d]) ? TURNOS[DIA[d]].push([a, c]) : console.error(`[Z18] HORARIO: día desconocido «${String(d)}» (usá lun mar mie jue vie sab dom): se ignora ese día.`));
});
TURNOS.forEach(t => { t.sort((x, y) => x[0] - y[0]); const m = []; t.forEach(([a, c]) => { const u = m[m.length - 1]; if (u && a <= u[1]) u[1] = Math.max(u[1], c); else m.push([a, c]); }); t.length = 0; t.push(...m); });   // ordena y une los turnos que se pisan o se tocan (12–15 y 15–18 = un solo turno 12–18)
// Días especiales cargados desde el panel (Actualización 8): { 'AAAA-MM-DD': [[abre, cierra], …] }; si hay uno para ese día, manda sobre el horario de la semana
const EXCEPCIONES = {};
// Feriados en los que el local no abre. Si desde el panel se carga un «día especial» para esa fecha, manda el panel.
const FERIADOS = { '2026-12-31': 'Fin de año', '2027-01-01': 'Año Nuevo' };
const ponerFeriados = () => Object.keys(FERIADOS).forEach(f => { EXCEPCIONES[f] = []; });
ponerFeriados();
const fechaIso = ms => new Date(ms - 3 * 3600000).toISOString().slice(0, 10);         // día en hora de Montevideo; ms = las 00:00 de ese día
const turnosDelDia = (i, ms) => EXCEPCIONES[fechaIso(ms)] || TURNOS[(i + 7) % 7];
// ¿Abierto en el instante `ms`? → { abierto: true, cierra } o { abierto: false, abre } (abre = el próximo turno, o null si no hay ninguno)
const estadoLocal = ms => {
  const hoy = medianoche(ms), dia = diaDeSemana(ms);
  for (let d = -1; d <= 7; d++) {                                      // ayer (por si su turno pasa de medianoche), hoy y una semana adelante
    for (const [a, c] of turnosDelDia(dia + d, hoy + d * DIA_MS)) {
      const abre = hoy + d * DIA_MS + a * 60000, cierra = hoy + d * DIA_MS + c * 60000;
      if (ms >= abre && ms < cierra) return { abierto: true, cierra };
      if (abre > ms) return { abierto: false, abre };                  // el primer turno que todavía no empezó es el próximo
    }
  }
  return { abierto: false, abre: null };
};
const DIAS_LARGOS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
const horaDe = ms => hhmm((ms - medianoche(ms)) / 60000);              // «20:00»
const cuandoEs = (ms, ahora) => {                                      // «hoy a las 20:00 hs» · «mañana a las 20:00 hs» · «el miércoles a las 20:00 hs»
  const dif = Math.round((medianoche(ms) - medianoche(ahora)) / DIA_MS);
  return `${dif === 0 ? 'hoy' : dif === 1 ? 'mañana' : 'el ' + DIAS_LARGOS[diaDeSemana(ms)]} a las ${horaDe(ms)} hs`;
};
// Día cerrado entero (un feriado, o un «día especial: cerrados» del panel)
const diaCerrado = ms => { const t = EXCEPCIONES[fechaIso(medianoche(ms))]; return !!t && !t.length; };
const cerradoHoy = ms => diaCerrado(ms) && !estadoLocal(ms).abierto;
// Lo que se escribe en la cabecera: el estado ('abierto' | 'pronto' | 'cerrado') y sus dos líneas
const textoEstado = (e, ahora) => {
  if (!e.abierto) return { estado: 'cerrado', titulo: 'Cerrado ahora', detalle: e.abre ? `Abrimos ${cuandoEs(e.abre, ahora)}` : 'Consultanos por WhatsApp' };
  const pronto = e.cierra - ahora <= PRONTO_MIN * 60000;
  return pronto ? { estado: 'pronto', titulo: 'Cerramos pronto', detalle: `Tomamos pedidos hasta las ${horaDe(e.cierra)} hs` }
    : { estado: 'abierto', titulo: 'Abierto · tomando pedidos', detalle: `Cerramos a las ${horaDe(e.cierra)} hs` };
};
let estadoTimer = null, estadoFirma = '';
const pintarEstadoLocal = () => {
  const el = $('estadoLocal');
  if (!el) return;                                                     // un index.html sin el indicador: no pasa nada
  clearTimeout(estadoTimer);
  try {
    const ahora = Date.now(), e = estadoLocal(ahora), m = window.Z18Stock ? window.Z18Stock.modoLocal() : 'auto';
    const t = m === 'cerrado' ? { estado: 'cerrado', titulo: 'Cerrado por ahora', detalle: 'No estamos tomando pedidos' }
      : m === 'abierto' ? { estado: 'abierto', titulo: 'Abierto · tomando pedidos', detalle: 'Podés hacer tu pedido' }
      : cerradoHoy(ahora) ? { estado: 'cerrado', titulo: 'Cerrado hoy', detalle: e.abre ? `Abrimos ${cuandoEs(e.abre, ahora)}` : 'Consultanos por WhatsApp' }
      : textoEstado(e, ahora), firma = `${t.estado}|${t.titulo}|${t.detalle}`;
    if (firma !== estadoFirma) {                                       // solo se toca la pantalla si algo cambió (el lector de pantalla no repite lo mismo)
      estadoFirma = firma; el.dataset.estado = t.estado; $('estadoTitulo').textContent = t.titulo; $('estadoDetalle').textContent = t.detalle;
    }
    // próximo cambio: el cierre (o el aviso de «cierra pronto»); cerrado, la apertura y la medianoche (de «mañana» a «hoy»)
    const cambio = e.abierto ? (t.estado === 'pronto' ? e.cierra : e.cierra - PRONTO_MIN * 60000) : Math.min(e.abre || Infinity, medianoche(ahora) + DIA_MS);
    estadoTimer = alCabo(pintarEstadoLocal, cambio - ahora);
  } catch (err) { console.error('[Z18] No se pudo calcular el estado del local:', err); el.dataset.estado = ''; }   // el indicador es informativo: si falla, se oculta y la web sigue
};
document.addEventListener('visibilitychange', () => { if (!document.hidden) pintarEstadoLocal(); });   // al volver a la pestaña (o despertar el celular) puede haber cambiado
addEventListener('pageshow', e => { if (e.persisted) pintarEstadoLocal(); });                         // volver con «atrás» desde la caché del navegador
document.addEventListener('z18:local', pintarEstadoLocal);
pintarEstadoLocal();

/* ================= 3) PLANTILLAS ================= */
// Foto superior de la tarjeta (con etiqueta opcional dentro de la imagen, nunca cortada)
const photo = (k, alt, tag = '', cls = 'aspect-[16/10]') => `
  <div class="photo ${cls}">
    ${ico('fire', 'absolute inset-0 m-auto text-4xl text-fire/30')}
    <img src="${imgUrl(k)}" alt="${alt}" loading="lazy" decoding="async" onerror="this.remove()">
    ${tag ? `<span class="tag">${tag}</span>` : ''}
  </div>`;

// Los dos botones de cada producto: Agregar al Carrito (principal) + Consultar por WhatsApp
const actions = (n, p) => `
  <button type="button" data-add="${key(n, p)}" class="btn-fire flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm">${ico('cart-plus', 'text-lg')} Agregar al Carrito</button>
  <a href="${wa(`${n} (${money(p)})`)}" target="_blank" rel="noopener" class="btn-ghost flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm">${ico('whatsapp', 'text-lg')} Consultar por WhatsApp</a>`;

// Estrella ⭐ de "mi hamburguesa favorita" (se pinta y se guarda desde paintFavorites / toggleFavorite, más abajo)
const favStar = n => `<button type="button" data-fav="${encodeURIComponent(n)}" aria-pressed="false" aria-label="Marcar ${n} como mi favorita" title="Marcar como mi favorita" class="fav-star"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9L12 2.6z"/></svg></button>`;
const card = (i, o) => `
  <article class="menu-card ${o && o.fav ? 'has-fav ' : ''}flex flex-col overflow-hidden rounded-2xl ${i.hot ? '!border-fire/70' : ''}">
    ${o && o.fav ? favStar(i.n) : ''}
    ${photo(i.im, i.n, i.tag)}
    <div class="flex flex-1 flex-col p-5">
      <div class="mb-2 flex items-start justify-between gap-3">
        <h3 class="text-lg font-bold leading-snug text-ink">${i.n}</h3><span class="price-tag">${money(i.p)}</span>
      </div>
      ${i.d ? `<p class="text-sm leading-relaxed text-muted">${i.d}</p>` : ''}
      <div class="mt-auto grid gap-2 pt-4">${actions(i.n, i.p)}</div>
    </div>
  </article>`;

// Fila compacta (extras): nombre + precio, y los mismos dos botones en versión corta
const row = ([n, p]) => `
  <li class="border-b border-dashed border-hairline py-3 last:border-0">
    <div class="flex items-start justify-between gap-3">
      <span class="font-semibold leading-snug text-ink">${n}</span><b class="price-tag !text-2xl">${money(p)}</b>
    </div>
    <div class="mt-3 grid grid-cols-2 gap-2">
      <button type="button" data-add="${key(n, p)}" aria-label="Agregar ${n} al carrito" class="btn-fire flex min-h-11 items-center justify-center gap-2 rounded-xl text-xs">${ico('cart-plus')} Agregar</button>
      <a href="${wa(`${n} (${money(p)})`)}" target="_blank" rel="noopener" aria-label="Consultar ${n} por WhatsApp" class="btn-ghost flex min-h-11 items-center justify-center gap-2 rounded-xl text-xs">${ico('whatsapp', 'text-base')} Consultar</a>
    </div>
  </li>`;

/* ================= 4) RENDER DEL MENÚ ================= */
const fill = (id, arr, fn) => { $(id).innerHTML = arr.map(fn).join(''); };

// Encabezados de sección desde data-t (título), data-s (subtítulo) y data-i (ícono)
document.querySelectorAll('section[data-t]').forEach(s => s.insertAdjacentHTML('afterbegin', `
  <div class="mb-6 text-center">
    <h2 class="font-display text-4xl tracking-wider text-ink sm:text-5xl">${s.dataset.i ? ico(s.dataset.i, 'mr-2 text-fire') : ''}${s.dataset.t}</h2>
    ${s.dataset.s ? `<p class="mt-1 font-brush text-gold sm:text-lg">${s.dataset.s}</p>` : ''}
  </div>`));

fill('burgersGrid', MENU.burgers, i => card(i, { fav: true }));
fill('combosGrid', MENU.combos, card);
fill('milasGrid', MENU.milas, card);
fill('pizzasGrid', MENU.pizzas, card);
fill('promosGrid', MENU.promos, card);
fill('gustos', MENU.gustos, g => `<li class="chip">${ico('plus', 'text-fire')}${g}</li>`);
fill('kidsGrid', MENU.kids, card);
fill('minutasGrid', MENU.minutas, card);
fill('drinksGrid', MENU.drinks, card);
fill('extrasList', MENU.extras, row);

/* ---------- CARGA DE FOTOS ----------
   Con el menú ya dibujado (ver «FOTOS DE Z18»):
   1) se piden las fotos de FOTOS_AL_ENTRAR, con prioridad baja para no competir con lo que la persona está viendo (con el «ahorro de datos» del celular encendido, ninguna);
   2) cada <img> que espera su foto se vigila: cuando se acerca a la pantalla (a 400 px de entrar) y sigue ahí 250 ms, se pide su archivo. Así un salto largo con los chips del menú
      no baja lo que pasa de largo. Las <img> que se dibujen después (Recompensas Z, la favorita de «Mi cuenta») se anotan solas; las de un panel cerrado se piden recién al abrirlo
      (y las de «Mi cuenta», a medida que se baja por el panel);
   3) una foto que se repite (la del Z18 Original está en Hamburguesas, Combos, Reclutas y Recompensas) se pide UNA vez y aparece en todas sus tarjetas a la vez;
   4) cada foto se busca en fotos/ y, si no está, suelta en la raíz (FOTO_LUGARES); el lugar que funcionó se prueba primero en las siguientes. Si no está en ninguno se reintenta dos veces
      (4 y 8 segundos después) y avisa UNA vez por consola, con las dos URLs que probó; si la persona vuelve a pasar por esa foto 30 s más tarde, lo intenta de nuevo. */
const FOTO_ESPERA_MS = 250, FOTO_ANTICIPO = '400px 0px', FOTO_REINTENTO_MS = 30000;
const FOTO_LUGARES = ['fotos/', ''];                                                    // dónde se busca cada foto: la carpeta «fotos» y, si ahí no está, SUELTA en la raíz del sitio (repositorio sin carpetas)
let fotoLugar = 0, fotoAvisoRaiz = false;                                               // el lugar que funcionó la última vez (se prueba primero) · el aviso «están en la raíz» se da UNA sola vez
const urlFoto = (f, lugar) => new URL(`${FOTO_LUGARES[lugar]}${f}.js`, document.baseURI).href;   // la dirección completa, para que la consola no deje dudas de qué se pidió
const PENDIENTES = `img[src^="${FOTO_PENDIENTE}#"]`;                                    // las <img> que esperan su foto
const nombreDe = img => (img.getAttribute('src') || '').slice(FOTO_PENDIENTE.length + 1);   // el nombre que imgUrl() dejó después del «#»
const fotoEstado = {};                                                                  // nombre → 'pidiendo' · { fallo: instante } (la que ya llegó no figura: está en window.Z18_FOTOS)
const esperando = new Map();                                                            // <img> → temporizador: se pide su foto si sigue cerca de la pantalla pasado FOTO_ESPERA_MS
const alVer = es => es.forEach(e => {
  const i = e.target;
  clearTimeout(esperando.get(i)); esperando.delete(i);
  if (e.isIntersecting) esperando.set(i, setTimeout(() => { esperando.delete(i); if (i.isConnected && i.matches(PENDIENTES)) pedirFoto(nombreDe(i)); }, FOTO_ESPERA_MS));
});
const vigia = new IntersectionObserver(alVer, { rootMargin: FOTO_ANTICIPO });          // el mismo recurso que usa la barra de navegación (sección 6): la pantalla es el marco
const vigiaCuenta = new IntersectionObserver(alVer, { root: $('auth'), rootMargin: FOTO_ANTICIPO });   // «Mi cuenta» se desplaza por dentro: ahí los 400 px se miden contra el panel (y mientras está cerrado no se pide nada)
const vigiaDe = img => (img.closest('#auth') ? vigiaCuenta : vigia);
const pintarFoto = f => { const u = hayFoto(f); if (u) document.querySelectorAll(PENDIENTES).forEach(i => { if (nombreDe(i) === f) { i.src = u; vigia.unobserve(i); vigiaCuenta.unobserve(i); } }); };
const pedirFoto = (f, prioridad = '', intento = 1, probados = 0) => {                   // probados = en cuántos FOTO_LUGARES ya no estaba en este intento
  if (!/^[\w-]+$/.test(f)) return console.error(`[Z18] «${f}» no sirve como nombre de foto: usá solo letras, números y guiones en el nombre de la foto.`);
  if (hayFoto(f)) return pintarFoto(f);                                                 // ya estaba (llegó antes, o se puso a mano en el HTML)
  const e = fotoEstado[f];
  if (!probados && intento === 1 && e && (e === 'pidiendo' || performance.now() - e.fallo < FOTO_REINTENTO_MS)) return;   // ya viene en camino, o falló hace poco
  fotoEstado[f] = 'pidiendo';
  const lugar = (fotoLugar + probados) % FOTO_LUGARES.length;
  const s = document.createElement('script');
  s.src = `${FOTO_LUGARES[lugar]}${f}.js`; if (prioridad) s.fetchPriority = prioridad;
  s.onload = () => {
    s.remove();
    if (hayFoto(f)) {
      delete fotoEstado[f]; fotoLugar = lugar; pintarFoto(f);
      if (lugar && !fotoAvisoRaiz) { fotoAvisoRaiz = true; console.warn(`[Z18] Las fotos se cargan sueltas desde la raíz del sitio (${s.src}) porque no existe la carpeta «fotos». Funciona, pero lo ordenado es subirlas a una carpeta «fotos» del repositorio, junto a app.js.`); }
    } else { fotoEstado[f] = { fallo: performance.now() }; console.error(`[Z18] ${s.src} cargó pero no trae la foto «${f}»: no se va a ver. Volvé a subir el archivo ${f}.js que viene con esta versión de app.js.`); }
  };
  s.onerror = () => {
    s.remove();
    if (probados + 1 < FOTO_LUGARES.length) return pedirFoto(f, prioridad, intento, probados + 1);   // ahí no estaba: se prueba el otro lugar enseguida
    if (intento < 3) setTimeout(() => pedirFoto(f, prioridad, intento + 1), intento * 4000);
    else { fotoEstado[f] = { fallo: performance.now() }; console.error(`[Z18] No se pudo cargar la foto «${f}»: no está en ${urlFoto(f, 0)} ni en ${urlFoto(f, 1)}. El menú funciona, pero sin esa foto. ¿Está subida la carpeta «fotos» —o los archivos sueltos— junto a app.js? ¿Hay conexión?`); }
  };
  document.head.appendChild(s);
};
const mirar = nodo => { if (nodo.matches(PENDIENTES)) vigiaDe(nodo).observe(nodo); nodo.querySelectorAll(PENDIENTES).forEach(i => vigiaDe(i).observe(i)); };
mirar(document.body);                                                                   // las del menú, que ya está dibujado…
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) mirar(n); }))).observe(document.body, { childList: true, subtree: true });   // …y las que se dibujen después
// Una imagen de stock (Unsplash) o con URL propia no viene de fotos/: la pide el navegador (con loading="lazy"). Si su sección está en FOTOS_AL_ENTRAR también se pide ya, y el <img> la reutiliza de la caché.
const precargas = new Map();
const precargarUrl = url => { if (precargas.has(url)) return; const i = new Image(); i.fetchPriority = 'low'; i.src = url; precargas.set(url, i); };
try {
  if (!(navigator.connection && navigator.connection.saveData)) (Array.isArray(FOTOS_AL_ENTRAR) ? FOTOS_AL_ENTRAR : []).forEach(sec => {
    if (!Array.isArray(MENU[sec])) return console.warn(`[Z18] FOTOS_AL_ENTRAR: «${sec}» no es una sección de MENU (las hay: ${Object.keys(MENU).filter(k => Array.isArray(MENU[k])).join(', ')}).`);
    MENU[sec].forEach(it => { const f = it && fotoDe(it.im); if (f) pedirFoto(f, 'low'); else if (it && it.im) precargarUrl(imgUrl(it.im)); });
  });
} catch (err) { console.error('[Z18] No se pudieron pedir las fotos de entrada:', err); }

// Mapa producto -> categoría de MENU (para saber si el carrito ya tiene "papas")
const CATEGORY_OF = {};
const mapCat = (cat, list) => (list || []).forEach(it => { CATEGORY_OF[Array.isArray(it) ? it[0] : it.n] = cat; });
['burgers', 'combos', 'milas', 'pizzas', 'promos', 'kids', 'minutas', 'drinks', 'extras']
  .forEach(c => mapCat(c, MENU[c]));

/* ── DATOS PARA GOOGLE · la carta ───────────────────────────────────────────────────────────────────────────────────────────────
   index.html trae el bloque «Restaurant» (<script type="application/ld+json" id="ldRestaurante">) con una copia de la carta, para los buscadores que no ejecutan JavaScript.
   Acá se vuelve a armar con MENU —la misma fuente que dibuja la carta que se ve— y con los títulos de sus secciones (data-t y data-s de index.html):
   si cambiás un precio, un nombre o una descripción en MENU, los datos para Google quedan al día sin tocar index.html. Si algo falla, queda la copia de index.html y la web sigue igual.
   Cada renglón: [id de la sección en index.html, claves de MENU que muestra, nombre propio (si no, el título de la sección)]. */
const CARTA_GOOGLE = [
  ['burgers', ['burgers']], ['combos', ['combos']], ['milanesas', ['milas']], ['pizzetas', ['pizzas', 'promos']],
  ['reclutas', ['kids']], ['minutas', ['minutas']], ['bebidas', ['drinks'], 'Bebidas'], ['bebidas', ['extras'], 'Extras']
];
const pintarCartaGoogle = () => { try {
  const ldEl = $('ldRestaurante'), ld = JSON.parse(ldEl.textContent);
  ld.hasMenu.hasMenuSection = CARTA_GOOGLE.map(([sec, claves, nombre]) => {
    const t = $(sec).dataset;
    return {
      '@type': 'MenuSection', name: nombre || t.t, ...(!nombre && t.s ? { description: t.s } : {}),
      hasMenuItem: claves.flatMap(k => [...MENU[k], ...nuevosPuestos.filter(x => x.cat === k)]).filter(it => !oculto(Array.isArray(it) ? it[0] : it.n)).map(it => {
        const [n, p, d] = Array.isArray(it) ? it : [it.n, it.p, it.d];          // los extras son pares [nombre, precio]
        return { '@type': 'MenuItem', name: n, ...(d ? { description: d } : {}), offers: { '@type': 'Offer', price: String(p), priceCurrency: 'UYU' } };
      })
    };
  });
  ldEl.textContent = JSON.stringify(ld);
} catch (err) { console.warn('[Z18] No se pudo actualizar la carta para Google (queda la copia de index.html):', err); } };

/* ── PUNTOS Z · catálogo de recompensas ───────────────────────────────────────────────
   Regla del programa: cada $25 de compra = 1 Punto Z (Z18 entrega un código con los puntos de cada pedido).
   ✏️ Para cambiar costos o productos editá SOLO esta lista:
      · name  → nombre que ve el cliente (en el carrito y en WhatsApp viaja como "<name> (canje N Puntos Z)")
      · cost  → Puntos Z que cuesta
      · value → el "Valor $X" que se muestra en la tarjeta
      · src   → foto: nombre del archivo (se busca en IMG sin la extensión) o la clave de una foto que ya usa el menú (z18, cola, beer…);
                si no está en IMG usa la foto "fallback"
      · menu  → (opcional) producto del menú al que equivale: es el que "Repetir pedido" vuelve a pedir a precio normal
      · papas → (opcional) cuenta como papas para la oferta del carrito
   ⚖️ Cómo se eligen los puntos: cada Punto Z = $25 de compra, así que un canje de N pts equivale a haber comprado $25 × N. La tasa de retorno
      general es ≈ 5 %: pts ≈ valor ÷ 1,25, redondeado a múltiplos de 5 (ej.: Papas Fritas $180 → 145 pts = $3.625 en compras; Z18 Original $369 → 300 pts = $7.500). */
const PESOS_POR_PUNTO_Z = 25;      // Cada $25 de compra = 1 Punto Z
const TOPE_Z = 1000;               // máximo ABSOLUTO de Puntos Z en la billetera de un cliente
const HITO_Z = 500;                // al acumular (históricos) 500 Puntos Z…
const BONO_HITO_Z = 30;            // …se regalan +30 PTS, una sola vez por cuenta
const RECOMPENSAS_Z = [   // de menor a mayor costo
  { id: 'coca-600',      name: 'Coca-Cola 600 ml',      cost: 70,  value: 90,  src: 'coca600', menu: 'Coca-Cola 600 ml' },
  { id: 'smith44',       name: 'Smith44 (473 ml)',      cost: 70,  value: 90,  src: 'smith44',     menu: 'Smith44 (473 ml)' },
  { id: 'papas-comunes', name: 'Papas Fritas',          cost: 145, value: 180, src: 'papas-comunes.png', menu: 'Papas fritas',              papas: true },
  { id: 'coca-15',       name: 'Coca-Cola 1,5 L',       cost: 145, value: 180, src: 'coca15',      menu: 'Coca-Cola 1.5 L' },
  { id: 'papas-cheddar', name: 'Papas Cheddar & Bacon', cost: 185, value: 230, src: 'papas-cheddar.png', menu: 'Papas con cheddar y bacon', papas: true },
  { id: 'pizzeta-muzza', name: 'Pizzeta Muzzarella',    cost: 300, value: 370, src: 'pizzeta-muzza.png', stock: 'Pizza al molde con muzzarella' },     // $370 = precio de la carta → $7.500 en compras (≈ 5 %)
  { id: 'z18-original',  name: 'Z18 Original',          cost: 300, value: 369, src: 'z18',         menu: 'Z18 Original' },
  { id: 'combo-z18',     name: 'Combo Z18 Original',    cost: 360, value: 445, src: 'z18',         menu: 'Combo Z18 Original' }
];
const rewardImg = r => { const k = r.src.replace(/\.[a-z0-9]+$/i, ''); return IMG[k] ? k : (r.fallback || k); };   // 'papas-comunes.png' → IMG['papas-comunes']
const nameHtml = r => r.name.replace(/&/g, '&amp;');                          // el "&" de "Cheddar & Bacon" en HTML
const REWARD_SUFFIX = / \(canje \d+ Puntos Z\)$/;                           // sufijo de los ítems canjeados dentro del carrito
const redeemName = r => `${r.name} (canje ${r.cost} Puntos Z)`;
RECOMPENSAS_Z.forEach(r => { PRICE[redeemName(r)] = 0; });                   // un canje cuesta $0 (también al recargar con el carrito guardado)
const REWARD_PAPAS = new Set(RECOMPENSAS_Z.filter(r => r.papas).map(r => r.name));   // nombres de las recompensas que ya son papas

// Canjes que ya NO se ofrecen (se quitaron del catálogo o cambiaron de costo en puntos). Si un cliente ya los había canjeado —puntos descontados— y los
// tiene en su carrito guardado, se siguen aceptando a $0 para que no pierda lo que pagó con sus puntos. No aparecen en el catálogo ni se pueden canjear de nuevo.
// Si volvés a cambiar un costo, sumá acá el [nombre, costo anterior].
const CANJES_RETIRADOS = [
  ['Pizzeta con Salsa', 80], ['Papas Fritas', 35], ['Papas Cheddar & Bacon', 65], ['Pizzeta Muzzarella', 110], ['Pizzeta Muzzarella', 215], ['Coca-Cola 600 ml', 35],
  ['Z18 Original', 140], ['Combo Z18 Original', 170], ['Coca-Cola 1.5 L', 70], ['Smith44 (473 ml)', 35]
].map(([name, cost]) => redeemName({ name, cost }));
CANJES_RETIRADOS.forEach(n => { PRICE[n] = 0; });

/* ══════════════════════════════ PRODUCTOS NUEVOS (panel → config/nuevos, los lee stock.js) ══════════════════════════════
   Se suman a su sección con la misma tarjeta que los demás. Va ANTES del carrito: así un producto nuevo guardado en el carrito no se descarta. */
const GRILLA_DE = { burgers: 'burgersGrid', combos: 'combosGrid', milas: 'milasGrid', pizzas: 'pizzasGrid', promos: 'promosGrid', kids: 'kidsGrid', minutas: 'minutasGrid', drinks: 'drinksGrid', extras: 'extrasList' };
const NOMBRE_NUEVO_OK = /^[\p{L}\p{N} .,'()+\-\/!¡¿?°%]{2,60}$/u;      // sin símbolos que puedan romper la página
let nuevosPuestos = [];                                                 // [{ cat, n, p, d }]
const ponerNuevos = () => {
  document.querySelectorAll('[data-nuevo]').forEach(e => e.remove());
  nuevosPuestos.forEach(({ n }) => { delete PRICE[n]; delete CATEGORY_OF[n]; });
  nuevosPuestos = [];
  const usados = new Set([...Object.keys(PRICE), 'Mejora de papas: cheddar y bacon'].map(n => n.toLowerCase()));
  ((window.Z18Stock && window.Z18Stock.nuevos()) || []).forEach(x => {
    const n = x.nombre, cat = x.categoria;
    if (x.oculto || !Object.prototype.hasOwnProperty.call(GRILLA_DE, cat) || !$(GRILLA_DE[cat])) return;
    if (!NOMBRE_NUEVO_OK.test(n) || /\(canje \d+ Puntos Z\)$/.test(n) || n in PRICE || usados.has(n.toLowerCase())) return;
    const d = String(x.descripcion || '').replace(/[<>&"`\\]/g, '').slice(0, 200), im = 'nuevo:' + x.id;
    IMG[im] = x.foto || FOTO_PENDIENTE;
    usados.add(n.toLowerCase());
    $(GRILLA_DE[cat]).insertAdjacentHTML('beforeend', cat === 'extras' ? row([n, x.precio]) : card({ n, p: x.precio, im, d }));   // row/card dejan el precio en PRICE
    $(GRILLA_DE[cat]).lastElementChild.dataset.nuevo = x.id;
    CATEGORY_OF[n] = cat;
    nuevosPuestos.push({ cat, n, p: x.precio, d });
  });
};
ponerNuevos();

/* ================= 5) CARRITO ================= */
// Stock (stock.js): ¿este renglón está agotado? Un canje de Puntos Z cuenta como el producto real de la carta al que equivale.
const productoDe = n => {
  if (!REWARD_SUFFIX.test(n)) return n;
  const base = n.replace(REWARD_SUFFIX, ''), r = RECOMPENSAS_Z.find(x => x.name === base);
  return r ? (r.menu || r.stock || base) : base;
};
const oculto = n => !!(window.Z18Stock && window.Z18Stock.carta().ocultos.includes(productoDe(n)));
const sinStock = n => !!(window.Z18Stock && window.Z18Stock.agotado(productoDe(n))) || oculto(n);   // oculto tampoco se puede pedir
const agotadosEnCarrito = () => Object.keys(cart).filter(sinStock);
const modoManual = () => (window.Z18Stock ? window.Z18Stock.modoLocal() : 'auto');
// No se toman pedidos: cerrado a mano, o un día cerrado entero (salvo que en el panel se haya puesto «Abierto»)
const sinPedidos = () => modoManual() === 'cerrado' || (modoManual() !== 'abierto' && cerradoHoy(Date.now()));
const textoCerrado = () => {
  if (modoManual() === 'cerrado') return 'Ahora estamos cerrados: no se pueden enviar pedidos. Tu carrito queda guardado.';
  const ahora = Date.now(), e = estadoLocal(ahora);
  return `Hoy estamos cerrados: no se pueden enviar pedidos.${e.abre ? ` Abrimos ${cuandoEs(e.abre, ahora)}.` : ''} Tu carrito queda guardado.`;
};
const avisarCerrado = () => {                           // true = hoy no se envían pedidos
  if (!sinPedidos()) return false;
  renderCart(); setCart(true);
  toast(textoCerrado(), 4500);
  return true;
};
const avisarAgotados = () => {                          // true = no se puede enviar todavía
  const faltan = agotadosEnCarrito();
  if (!faltan.length) return false;
  renderCart(); setCart(true);
  toast(`Se agotó: ${faltan.join(', ')}. Quitalo para enviar el pedido.`, 4500);
  return true;
};
let cart = {};                                                     // { nombre: cantidad }
try { cart = JSON.parse(localStorage.getItem('z18-cart')) || {}; } catch (e) { cart = {}; }
PRICE['Mejora de papas: cheddar y bacon'] = 50;      // se agrega antes de limpiar: si no, al recargar la página se perdía del carrito
const GUSTO_PREFIJO = 'Gusto: ', PRECIO_GUSTO = 90;      // los gustos de pizzeta («Agregá gustos · $90 c/u»): cada uno es un renglón del carrito
MENU.gustos.forEach(g => { PRICE[GUSTO_PREFIJO + g] = PRECIO_GUSTO; });
Object.keys(cart).forEach(n => { if (PRICE[n] === undefined || !(cart[n] > 0)) delete cart[n]; });   // descarta productos que ya no existen

/* ── CÓMO VA CADA HAMBURGUESA O PIZZETA (lo que se elige en la ficha) ─────────────────────────────────────────────────────
   En el carrito cada extra o gusto pago es un renglón (con su precio, total y panel). Acá solo se anota A CUÁL va
   y qué se le saca, para mostrarlo en el carrito y escribirlo en el pedido: detalles = [{ base, extras: [], sin: [], nota }], uno por unidad.
   En las pizzetas además: pz (cuántas trae: 1 o 2), en (a cuál pizzeta va cada gusto de extras), incluye y faltan (gustos de la promo) y bebida. */
const DET_KEY = 'z18-detalles';
let detalles = [];
try {
  detalles = limpiarDetalles(JSON.parse(localStorage.getItem(DET_KEY)));
} catch (e) { detalles = []; }
// (function y no const: también la usa la carga de arriba y el historial)
function limpiarDetalles(lista) {
  const textos = a => (Array.isArray(a) ? a : []).filter(x => typeof x === 'string').map(x => x.slice(0, 60));
  return (Array.isArray(lista) ? lista : []).filter(d => d && typeof d.base === 'string').map(d => ({ base: d.base, extras: textos(d.extras), sin: textos(d.sin), nota: String(d.nota || '').slice(0, 60),
    pz: d.pz === 1 || d.pz === 2 ? d.pz : 0, en: (Array.isArray(d.en) ? d.en : []).map(i => (i === 1 ? 1 : 0)), incluye: textos(d.incluye), faltan: Math.min(3, Math.max(0, d.faltan | 0)), bebida: String(d.bebida || '').slice(0, 30) }));
}
// Que las anotaciones nunca digan más de lo que hay en el carrito (se quitaron unidades, se vació, se agotó…)
const ajustarDetalles = () => {
  const visto = {}, usado = {};
  detalles = detalles.filter(d => (visto[d.base] = (visto[d.base] || 0) + 1) <= (cart[d.base] || 0));
  detalles.forEach(d => {
    const quedan = d.extras.map((x, k) => [x, (d.en || [])[k] || 0]).filter(([x]) => (usado[x] = (usado[x] || 0) + 1) <= (cart[x] || 0));
    d.extras = quedan.map(g => g[0]); d.en = quedan.map(g => g[1]);
  });
  detalles = detalles.filter(d => d.extras.length || d.sin.length || d.nota || (d.incluye || []).length || d.faltan || d.bebida);
  try { localStorage.setItem(DET_KEY, JSON.stringify(detalles)); } catch (e) {}
};
// Las anotaciones de un producto, juntando las iguales: [{ q, texto }]
const gustosDe = d => {                                               // qué lleva cada pizzeta: los incluidos y los pagos
  const porPizzeta = Array.from({ length: d.pz }, (_, i) => [...(i ? [] : d.incluye || []), ...d.extras.filter((x, k) => ((d.en || [])[k] || 0) === i).map(x => x.replace(GUSTO_PREFIJO, ''))]);
  if (d.pz === 1) return porPizzeta[0].length ? `con ${porPizzeta[0].join(' + ')}` : '';
  return porPizzeta.some(g => g.length) ? porPizzeta.map((g, i) => `${i + 1}ª ${g.length ? `con ${g.join(' + ')}` : 'sin gustos'}`).join(' | ') : '';
};
const detallesDe = (n, lista = detalles) => {
  const m = new Map();
  lista.filter(d => d.base === n).forEach(d => {
    const texto = [d.sin.map(x => `SIN ${x.toLowerCase()}`).join(', '), d.pz ? gustosDe(d) : d.extras.length ? `con ${d.extras.map(x => x.startsWith('Mejora de papas') ? 'papas con cheddar y bacon' : x).join(' + ')}` : '',
      d.faltan ? `${d.faltan} gusto${d.faltan === 1 ? '' : 's'} sin elegir` : '', d.bebida ? (d.bebida === 'Zero' ? 'Zero' : `bebida: ${d.bebida}`) : '', d.nota ? `«${d.nota}»` : ''].filter(Boolean).join(' · ');
    m.set(texto, (m.get(texto) || 0) + 1);
  });
  return [...m].map(([texto, q]) => ({ q, texto }));
};

const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
const total = () => Object.entries(cart).reduce((s, [n, q]) => s + PRICE[n] * q, 0);

/* ── PAPAS DEL CARRITO · qué ofrece el cartel «¡Coronemos el pedido!» y cuándo puede existir la «Mejora de papas» ──────────────────────────────
   papasDe(renglón) dice qué trae cada renglón del carrito:
     'comunes'     → ya pidió papas fritas comunes: «Papas fritas», combos, milanesas al plato y menú de reclutas (o esas papas canjeadas con Puntos Z) → se pueden mejorar con cheddar y bacon (+$50)
     'cheddar'     → ya son papas con cheddar y bacon (Papas con cheddar y bacon, Salchipapa Z18 y su combo) → no hay nada que ofrecer
     'hamburguesa' → una hamburguesa de la sección «Hamburguesas» (Crispy BBQ incluida): NO cuenta como papas → es lo único que dispara «¿agregar papas fritas?»
     null          → bebida, pizza, extra…: no se ofrece nada
   La «Mejora de papas: cheddar y bacon» ($50 = lo que separa las papas fritas de las papas con cheddar y bacon) es un renglón que solo vale JUNTO a papas
   comunes: ajustarMejora() la saca cuando no queda ninguna y no deja más mejoras que porciones de papas. */
const UPSELL_A_NAME = 'Mejora de papas: cheddar y bacon';          // línea nueva, no es un producto real del menú
const UPSELL_A_PRICE = 50;
PRICE[UPSELL_A_NAME] = UPSELL_A_PRICE;
const UPSELL_B_NAME = 'Papas fritas';                              // ya existe en MENU.minutas a $180
const HAMBURGUESAS_CATS = ['burgers'];                             // hamburguesas sueltas (Crispy BBQ incluida): no cuentan como papas
const PAPAS_COMUNES_CATS = ['combos', 'milas', 'kids'];            // categorías que traen papas fritas: combos, milanesas al plato y menú de reclutas
const PAPAS_COMUNES_MINUTAS = ['Papas fritas'];                    // minutas que son papas fritas comunes
const PAPAS_CON_CHEDDAR = ['Papas con cheddar y bacon', 'Salchipapa Z18', 'Combo Salchipapa Z18'];   // ya traen cheddar y bacon (la Salchipapa además lleva pancho y huevo)
const REWARD_CON_CHEDDAR = new Set(RECOMPENSAS_Z.filter(r => r.papas && PAPAS_CON_CHEDDAR.includes(r.menu)).map(r => r.name));   // la recompensa «Papas Cheddar & Bacon»

const papasDe = n => {
  const base = n.replace(REWARD_SUFFIX, '');                        // un ítem canjeado cuenta como el producto real que es
  if (REWARD_SUFFIX.test(n) && REWARD_PAPAS.has(base)) return REWARD_CON_CHEDDAR.has(base) ? 'cheddar' : 'comunes';   // papas canjeadas con Puntos Z (Papas Fritas / Cheddar & Bacon), con el costo que tuvieran
  if (PAPAS_CON_CHEDDAR.includes(base)) return 'cheddar';
  const cat = CATEGORY_OF[base];
  if (PAPAS_COMUNES_CATS.includes(cat) || (cat === 'minutas' && PAPAS_COMUNES_MINUTAS.includes(base))) return 'comunes';
  return HAMBURGUESAS_CATS.includes(cat) ? 'hamburguesa' : null;
};
// Qué hay en el carrito ahora: 'comunes' → papas para mejorar (oferta A) · 'cheddar' → todas las papas ya traen cheddar y bacon (sin oferta) ·
// 'hamburguesa' → hay hamburguesa y ninguna papa (oferta B: agregar papas fritas) · 'ninguna' → ni papas ni hamburguesa (sin oferta)
const papasEnCarrito = () => {
  const tipos = Object.keys(cart).map(papasDe);
  return tipos.includes('comunes') ? 'comunes' : tipos.includes('cheddar') ? 'cheddar' : tipos.includes('hamburguesa') ? 'hamburguesa' : 'ninguna';
};
const porcionesDePapas = () => Object.entries(cart).reduce((s, [n, q]) => s + (papasDe(n) === 'comunes' ? q : 0), 0);   // porciones de papas comunes: las únicas que se pueden mejorar
// La mejora no puede quedar sola ni repetirse más que las papas: la saca (o la baja) y devuelve el aviso para la persona ('' si no cambió nada)
const ajustarMejora = () => {
  const q = cart[UPSELL_A_NAME];
  if (!q) return '';
  const tope = porcionesDePapas();
  if (q <= tope) return '';
  if (tope > 0) { cart[UPSELL_A_NAME] = tope; return 'La mejora de cheddar y bacon es una por porción de papas.'; }
  delete cart[UPSELL_A_NAME];
  return 'Sacamos la mejora de cheddar y bacon: tu pedido ya no tiene papas.';
};

// Mensaje automático con el resumen del pedido
// ref (opcional): el código de 4 letras con el que el pedido quedó en la pantalla de cocina → «Pedido N° ABCD» al final del mensaje
const orderText = ref => {
  const note = $('note').value.trim(), d = datosEntrega();
  const who = d.nombre ? `Soy ${d.nombre}${d.telefono ? ' (' + d.telefono + ')' : ''}. ` : d.telefono ? `Mi teléfono es ${d.telefono}. ` : '';   // sin nombre (es opcional) igual va el teléfono
  const prefs = user && kitchenNotes ? `\n\nNotas de cocina: ${kitchenNotes}` : '';
  const pago = textoPago();
  const dest = (pago ? `\n${pago}` : '') + (d.direccion ? `\n\nDelivery a: ${d.direccion}` : '');
  return `¡Hola Z18! ${who}Quiero hacer este pedido:\n\n`
    + Object.entries(cart).map(([n, q]) => `• ${q} x ${n} — ${money(PRICE[n] * q)}` + detallesDe(n).map(d => `\n    ↳ ${d.q}: ${d.texto}`).join('')).join('\n')
    + `\n\nTotal: ${money(total())} (envío a coordinar)` + dest + (note ? `\n\nAclaraciones: ${note}` : '') + prefs + (ref ? `\n\nPedido N° ${ref}` : '');
};
const updateSend = () => { $('send').href = count() ? waRaw(orderText()) : '#'; };

// Miniatura de un producto (carrito y «Pedir de nuevo»): su foto del menú, o el ícono si no tiene
const IM_DE = {};
['burgers', 'combos', 'milas', 'pizzas', 'promos', 'kids', 'minutas', 'drinks'].forEach(c => (MENU[c] || []).forEach(it => { IM_DE[it.n] = it.im; }));
const mini = n => { const im = IM_DE[n.replace(REWARD_SUFFIX, '')]; return `${ico(n.startsWith(GUSTO_PREFIJO) || ['pizzas', 'promos'].includes(CATEGORY_OF[n]) ? 'pizza-slice' : 'burger')}${im ? `<img src="${imgUrl(im)}" alt="" decoding="async" onerror="this.remove()">` : ''}`; };
const line = ([n, q]) => `
  <div class="linea">
    <span class="mini" aria-hidden="true">${mini(n)}</span>
    <div class="min-w-0">
      <p class="linea-nombre">${n}</p>
      <p class="linea-unidad">${money(PRICE[n])} c/u</p>
      ${detallesDe(n).map(d => `<p class="linea-extras">${d.q}: ${escHtml(d.texto)}</p>`).join('')}
      ${sinStock(n) ? '<p class="mt-1 text-xs font-bold text-fire" role="status">NO DISPONIBLE (agotado): quitalo para poder enviar el pedido.</p>' : ''}
      <div class="linea-pie">
        <div class="paso">
          <button type="button" data-dec="${encodeURIComponent(n)}" aria-label="Quitar uno: ${n}" class="qty">−</button>
          <b>${q}</b>
          <button type="button" data-inc="${encodeURIComponent(n)}" aria-label="Sumar uno: ${n}" class="qty">+</button>
        </div>
        <span class="linea-total">${money(PRICE[n] * q)}</span>
      </div>
    </div>
  </div>`;
// Los datos de entrega ya completos se muestran en un renglón («Te lo llevamos a…») en vez del formulario entero
let entPlegado = false;
function pintarEntrega() {
  const c = count();
  $('cartDatos').hidden = !c || entPlegado;
  $('entResumen').hidden = !c || !entPlegado;
  if (entPlegado) { const d = datosEntrega(); $('entResumenTxt').textContent = [d.direccion, d.nombre, d.telefono].filter(Boolean).join(' · '); }
}

// Puntos Z de este pedido, arriba del total: cuántos suma ($25 = 1, igual que el código que crea el panel) y qué premio alcanza para canjear.
// (Usa solo cosas declaradas antes del primer renderCart de la carga.)
function pintarPuntosCarrito() {
  let caja = $('cartPuntos');
  if (!caja) {
    caja = document.createElement('p'); caja.id = 'cartPuntos'; caja.className = 'pts-carrito';
    $('total').closest('.total-fila').before(caja);
  }
  const suma = Math.floor(total() / PESOS_POR_PUNTO_Z);
  caja.hidden = suma < 1;
  if (caja.hidden) return;
  const conSaldo = !!(user && user.uid && perfilListo), tengo = conSaldo ? puntosZ : 0;
  const pts = n => `${n} ${n === 1 ? 'Punto Z' : 'Puntos Z'}`;
  let titulo = `Sumás ${pts(Math.min(suma, TOPE_Z - tengo))} con este pedido`, detalle = 'Pedilo, te pasamos el código y lo canjeás en «Mi cuenta».';
  if (tengo >= TOPE_Z) {
    titulo = 'Tu billetera de Puntos Z está llena';
    detalle = `Canjeá un premio antes de usar otro código: el máximo es ${TOPE_Z}.`;
  } else {
    const van = Math.min(TOPE_Z, tengo + suma), hay = RECOMPENSAS_Z.filter(r => !sinStock(redeemName(r)));
    const alcanza = hay.filter(r => r.cost <= van).reduce((a, r) => (!a || r.cost > a.cost ? r : a), null), proximo = hay.find(r => r.cost > van);
    const premio = alcanza ? `alcanza para canjear ${alcanza.name}` : proximo ? `te faltan ${proximo.cost - van} para ${proximo.name}` : '';
    if (premio) detalle += conSaldo ? ` Vas a tener ${van}: ${premio}.` : ` ${premio[0].toUpperCase()}${premio.slice(1)}.`;
  }
  caja.innerHTML = '<b></b><small></small>';
  caja.firstChild.textContent = `⭐ ${titulo}`;
  caja.lastChild.textContent = detalle;
}

const renderCart = () => {
  const aviso = ajustarMejora();                      // la «Mejora de papas» solo existe junto a papas comunes (ver papasDe)
  ajustarDetalles();
  const c = count();
  $('cartItems').innerHTML = c ? Object.entries(cart).map(line).join('')
    : `<div class="grid place-items-center gap-2 py-16 text-center text-muted">${ico('burger', 'text-4xl text-fire')}<p class="font-semibold">Tu carrito está vacío</p><p class="text-sm">Sumá productos desde el menú.</p></div>`;
  $('badge').textContent = c;
  $('badge').classList.toggle('hidden', !c);
  $('badge').classList.toggle('grid', !!c);
  $('sub').textContent = $('total').textContent = money(total());
  pintarBarra(c, total());
  pintarPuntosCarrito();
  $('clear').hidden = !c;
  pintarEntrega();                                    // sin productos no hay datos de entrega que pedir
  $('cartCuenta').textContent = c ? `${c} ${c === 1 ? 'producto' : 'productos'}` : '';
  $('notaBox').hidden = !c;
  $('send').classList.toggle('opacity-40', !c || sinPedidos());
  if ($('cerradoAviso')) { const x = sinPedidos(); $('cerradoAviso').hidden = !x; if (x) $('cerradoAviso').textContent = textoCerrado(); }
  pintarPago();
  $('send').classList.toggle('pointer-events-none', !c);
  $('send').setAttribute('aria-disabled', String(!c));
  updateSend();
  try { localStorage.setItem('z18-cart', JSON.stringify(cart)); } catch (e) {}
  if (aviso) toast(aviso, 3200);
};

const change = (n, d) => {
  cart[n] = (cart[n] || 0) + d; if (cart[n] < 1) delete cart[n];
  if (d < 0) {
    const mias = detalles.filter(x => x.base === n);
    if (mias.length > (cart[n] || 0)) {
      const fuera = mias[mias.length - 1];
      detalles.splice(detalles.indexOf(fuera), 1);
      fuera.extras.forEach(x => { if (cart[x]) { cart[x] -= 1; if (cart[x] < 1) delete cart[x]; } });
    }
  }
  renderCart();
};

const toast = (t, ms = 1800) => {                       // ms: cuánto queda a la vista (los avisos largos piden más)
  const el = $('toast');
  el.textContent = t;
  el.classList.remove('opacity-0', 'translate-y-4');
  clearTimeout(toast.id);
  toast.id = setTimeout(() => el.classList.add('opacity-0', 'translate-y-4'), ms);
};

// Vibración táctil corta al tocar un botón de interacción (si el dispositivo la soporta)
const vibrate = (ms = 50) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };

// Un solo listener para todos los botones de agregar / sumar / quitar
document.addEventListener('click', e => {
  const b = e.target.closest('[data-add],[data-inc],[data-dec]');
  if (!b) return;
  try {
    vibrate();
    const raw = b.dataset.add ?? b.dataset.inc ?? b.dataset.dec;
    if (raw === undefined) return;
    const n = decodeURIComponent(raw);
    if (!(n in PRICE)) return;                       // producto desconocido: no rompe el carrito
    if (b.dataset.dec === undefined && sinStock(n)) { toast(`${n} está agotado por ahora.`); return; }
    if (REWARD_SUFFIX.test(n)) {                     // un canje de Puntos Z es de a una unidad (otra unidad = otro canje)
      if (b.dataset.inc !== undefined) { toast('Cada canje es una unidad. Para otra, canjeala de nuevo en Mi cuenta.'); return; }
      if (b.dataset.dec !== undefined) toast('Quitaste el canje. Los Puntos Z usados no se devuelven.');
    }
    change(n, b.dataset.dec !== undefined ? -1 : 1);
    if (b.dataset.add !== undefined) {
      const zero = !!b.closest('#drinksGrid .menu-card[data-sabor="Zero"]');
      if (zero) { detalles.push({ base: n, extras: [], en: [], sin: [], nota: '', pz: 0, incluye: [], faltan: 0, bebida: 'Zero' }); renderCart(); }
      toast(`Agregado: ${n}${zero ? ' (Zero)' : ''}`);
      const cb = $('cartBtn'); if (cb) { cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump'); }
    }
  } catch (err) {
    console.error('Z18 · error al actualizar el carrito:', err);
    toast('Ups, no se pudo actualizar el carrito. Probá de nuevo.');
  }
});

// Abrir / cerrar el panel (el resto de la página queda inerte mientras está abierto)
const setCart = open => {
  $('cart').classList.toggle('translate-x-full', !open);
  $('cart').inert = !open;
  $('overlay').classList.toggle('hidden', !open);
  lock(open);
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) {
    if (window.Z18Stock) window.Z18Stock.actualizar();   // stock fresco antes de enviar
    pintarPuntosCarrito();
    cargarEntrega();                                  // nombre, teléfono y entrega: lo último que se usó en este dispositivo o los datos de la cuenta
    entPlegado = validarEntrega(); pintarEntrega();
    if ($('note').value.trim()) $('notaBox').open = true;
    try { if (count() && window.Z18Cocina) window.Z18Cocina.calentar(); } catch (e) {}   // deja lista la conexión con la cocina: al tocar «Enviar» el pedido sale al instante, antes de que el celular salte a WhatsApp
  }
  (open ? $('cartClose') : $('cartBtn')).focus();
};
$('cartBtn').onclick = () => setCart(true);
$('cartClose').onclick = $('overlay').onclick = () => setCart(false);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('cart').inert && $('clearModal').classList.contains('hidden')) setCart(false); });
$('note').addEventListener('input', updateSend);
document.addEventListener('z18:local', () => renderCart());
document.addEventListener('z18:stock', () => { renderCart(); if ($('zRewards').children.length) renderRecompensas(); });

/* ── DATOS DE ENTREGA ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
   Lo que la cocina necesita para preparar y entregar el pedido: teléfono y dirección de entrega (obligatorios) y el nombre (OPCIONAL, para quien compra sin cuenta: si lo escribe se guarda en el
   dispositivo y sale con el pedido; si lo deja vacío, en la cocina figura como «Cliente», porque cocina.js y firestore.rules piden 2 letras como mínimo y así el pedido entra igual).
   Solo hay delivery: no se ofrece retiro en el local (el tipo de entrega viaja siempre como «delivery»; si un dispositivo había guardado «retiro» de antes, se ignora).
   Se rellenan solos con lo último que se usó en este dispositivo (localStorage z18_pedido) o con los datos de la cuenta, y se borran al cerrar sesión.
   Van en el mensaje de WhatsApp y, con cocina.js, también a la pantalla de cocina (admin.html). Los límites son los mismos que valida firestore.rules. */
const ENT_KEY = 'z18_pedido', ENT_MIN_DIRECCION = 5;
/* ¿Cómo pagás? El método queda guardado en el dispositivo; el «con cuánto» es de cada pedido y no se guarda. */
const PAGO_KEY = 'z18_pago';
const pagoRadios = () => [...document.querySelectorAll('input[name="pago"]')];
const pagoMetodo = () => { const r = pagoRadios().find(x => x.checked); return r ? r.value : ''; };
const pagoGuardado = () => { try { return localStorage.getItem(PAGO_KEY) || ''; } catch (e) { return ''; } };
const elegirPago = m => { pagoRadios().forEach(r => { r.checked = r.value === m; }); };
const pagaCon = () => (pagoMetodo() === 'Efectivo' && $('pagoCon') ? Number($('pagoCon').value.trim().replace(/[.,]\d{1,2}$/, '').replace(/\D/g, '')) || 0 : 0);   // «1.000», «$ 1000» y «1000,00» son 1000
const textoPago = () => {                             // lo que va en el mensaje de WhatsApp y a la cocina
  const m = pagoMetodo(), con = pagaCon(), t = total();
  if (!m) return '';
  if (!con || con < t) return `Pago: ${m}`;
  return con === t ? `Pago: ${m} (justo, sin vuelto)` : `Pago: ${m}, paga con ${money(con)} (vuelto ${money(con - t)})`;
};
function pintarPago() {
  const caja = $('pagoBox');
  if (!caja) return;
  const c = count(), t = total(), con = pagaCon(), info = $('pagoInfo');
  caja.hidden = !c;
  $('pagoVuelto').hidden = pagoMetodo() !== 'Efectivo';
  info.textContent = !con || !c ? '' : con < t ? `No alcanza: el total es ${money(t)}.` : con === t ? 'Justo, sin vuelto.' : `Tu vuelto: ${money(con - t)}`;
  info.classList.toggle('mal', !!con && con < t);
}
const validarPago = () => {                            // un monto que no llega al total es un error de tipeo: se avisa antes de enviar
  const con = pagaCon();
  if (!con || con >= total()) return true;
  setCart(true); pintarPago(); $('pagoCon').focus();
  toast(`Con ${money(con)} no alcanza: el total es ${money(total())}.`, 4000);
  return false;
};
if ($('pagoBox')) {
  elegirPago(pagoGuardado());
  $('pagoBox').addEventListener('change', () => { try { localStorage.setItem(PAGO_KEY, pagoMetodo()); } catch (e) {} pintarPago(); updateSend(); });
  $('pagoBox').addEventListener('input', () => { pintarPago(); updateSend(); });
}
const limpiarPago = () => {
  try { localStorage.removeItem(PAGO_KEY); } catch (e) {}
  elegirPago(''); if ($('pagoCon')) $('pagoCon').value = '';
  pintarPago();
};
const NOMBRE_SIN_DATO = 'Cliente';                    // cómo figura en la cocina quien no escribió su nombre
const ENT_CAMPOS = ['nombre', 'telefono', 'direccion'];
const ENT_ID = { nombre: 'entNombre', telefono: 'entTelefono', direccion: 'entDireccion' };
const ENT_MSG = {
  nombre: 'Escribí al menos 2 letras, o dejá el nombre vacío.',
  telefono: 'Escribí un teléfono válido, por ejemplo 099 123 456.',
  direccion: 'Escribí la dirección de entrega: calle, número y esquina o referencia.'
};
const limpioEnt = t => String(t == null ? '' : t).replace(/\s+/g, ' ').trim();
const datosEntrega = () => ({ tipo: 'delivery', nombre: limpioEnt($('entNombre').value), telefono: limpioEnt($('entTelefono').value), direccion: limpioEnt($('entDireccion').value) });
const telefonoOk = t => { const f = window.Z18Cocina && window.Z18Cocina.telefono; return typeof f === 'function' ? !!f(t) : /^\d{8,15}$/.test(String(t).replace(/\D/g, '')); };   // la misma regla que usa cocina.js (099 123 456 → 598 99 123 456)
const entMal = (campo, d) => campo === 'nombre' ? d.nombre.length === 1 : campo === 'telefono' ? !telefonoOk(d.telefono) : d.direccion.length < ENT_MIN_DIRECCION;   // el nombre puede quedar vacío; lo que no sirve es una sola letra
const entPintar = (campo, msg) => {                   // aviso rojo debajo del campo (y aria-invalid para los lectores de pantalla)
  $(ENT_ID[campo] + 'Err').textContent = msg || '';
  const el = $(ENT_ID[campo]);
  if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
};
// mostrar = true: marca lo que falta y lleva el foco al primer campo incompleto. Devuelve true si está todo bien.
const validarEntrega = (mostrar = false) => {
  const d = datosEntrega(), malos = ENT_CAMPOS.filter(c => entMal(c, d));
  if (mostrar) {
    ENT_CAMPOS.forEach(c => entPintar(c, malos.includes(c) ? ENT_MSG[c] : ''));
    if (malos.length) { entPlegado = false; pintarEntrega(); $(ENT_ID[malos[0]]).focus(); }
  }
  return !malos.length;
};
const entRefrescar = () => { const d = datosEntrega(); ENT_CAMPOS.forEach(c => { if ($(ENT_ID[c] + 'Err').textContent && !entMal(c, d)) entPintar(c, ''); }); };   // al corregir un campo su aviso se va solo
const guardarEntrega = () => { try { const d = datosEntrega(); localStorage.setItem(ENT_KEY, JSON.stringify({ nombre: d.nombre, telefono: d.telefono, tipoEntrega: d.tipo, direccion: d.direccion })); } catch (e) {} };
const leerEntrega = () => { try { const o = JSON.parse(localStorage.getItem(ENT_KEY)); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } };
const cargarEntrega = () => {                         // rellena SOLO los campos vacíos: no pisa lo que la persona está escribiendo
  const g = leerEntrega(), txt = v => typeof v === 'string' ? v : '', poner = (id, v) => { const el = $(id); if (!el.value.trim() && v) el.value = limpioEnt(v).slice(0, el.maxLength); };
  poner('entNombre', txt(g.nombre) || (user && user.name));
  poner('entTelefono', txt(g.telefono) || (user && user.phone));
  poner('entDireccion', txt(g.direccion));
  updateSend();
};
const limpiarEntrega = () => {                        // al cerrar sesión no queda nada de la persona anterior, ni en pantalla ni en el dispositivo
  ['entNombre', 'entTelefono', 'entDireccion'].forEach(id => { $(id).value = ''; });
  try { localStorage.removeItem(ENT_KEY); } catch (e) {}
  limpiarPago();
  ENT_CAMPOS.forEach(c => entPintar(c, ''));
  entPlegado = false; pintarEntrega();
  updateSend();
};
$('cartDatos').addEventListener('input', () => { guardarEntrega(); entRefrescar(); updateSend(); });
$('entResumen').onclick = () => { entPlegado = false; pintarEntrega(); $('entDireccion').focus(); };
$('cartDatos').addEventListener('change', () => { guardarEntrega(); entRefrescar(); updateSend(); });
$('cartDatos').addEventListener('submit', e => { e.preventDefault(); validarEntrega(true); });        // (por si algún navegador envía el formulario con Enter: no recarga la página)
$('cartDatos').addEventListener('keydown', e => {                      // Enter pasa al campo siguiente (en el celular el teclado muestra «Siguiente») y en el último cierra el teclado
  if (e.key !== 'Enter' || e.isComposing || e.target.tagName !== 'INPUT') return;
  e.preventDefault();
  const orden = ['entNombre', 'entTelefono', 'entDireccion', 'note'].map($).filter(el => el && el.offsetParent !== null), i = orden.indexOf(e.target);
  if (i >= 0 && i < orden.length - 1) orden[i + 1].focus(); else e.target.blur();
});

// ── «Vaciar carrito»: la lógica de siempre (los canjes de Puntos Z se mantienen), pero ahora pide confirmación ──
const vaciarCarrito = () => {
  const keep = {}; Object.keys(cart).forEach(n => { if (REWARD_SUFFIX.test(n)) keep[n] = cart[n]; });   // los canjes ya se pagaron con puntos: no se borran solos
  cart = keep; renderCart();
  if (Object.keys(keep).length) toast('Vaciamos tu carrito. Tus canjes de Puntos Z se mantienen.');
};
// Cartel de confirmación (evita que un toque sin querer, sobre todo en el celular, tire todo el pedido). Como los canjes no se borran,
// si el carrito solo tiene canjes no hay nada en riesgo y no se pregunta.
let vaciarFoco = null;
const abrirVaciar = () => {
  vaciarFoco = document.activeElement;
  $('clearNote').hidden = !Object.keys(cart).some(n => REWARD_SUFFIX.test(n));
  clearTimeout(toast.id); $('toast').classList.add('opacity-0', 'translate-y-4');    // un aviso viejo («Agregado: …») no tapa los botones del cartel
  $('clearModal').classList.remove('hidden'); $('clearOverlay').classList.remove('hidden'); $('clearModal').inert = false;
  $('cart').inert = true;                                                             // mientras el cartel está abierto, el carrito queda quieto detrás
  $('clearNo').focus();                                                               // el foco arranca en la opción segura: Cancelar
};
const cerrarVaciar = () => {
  $('clearModal').classList.add('hidden'); $('clearOverlay').classList.add('hidden'); $('clearModal').inert = true;
  $('cart').inert = $('cart').classList.contains('translate-x-full');                  // el carrito vuelve a estar activo (sigue abierto detrás)
  const f = vaciarFoco && document.contains(vaciarFoco) && !vaciarFoco.hidden ? vaciarFoco : $('cartClose');   // si «Vaciar carrito» ya no se ve, el foco va a la X
  vaciarFoco = null; f.focus({ preventScroll: true });
};
$('clear').onclick = () => { if (Object.keys(cart).some(n => !REWARD_SUFFIX.test(n))) abrirVaciar(); else vaciarCarrito(); };
$('clearNo').onclick = $('clearOverlay').onclick = () => { vibrate(); cerrarVaciar(); };
$('clearYes').onclick = () => { vibrate(); vaciarCarrito(); cerrarVaciar(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('clearModal').classList.contains('hidden')) cerrarVaciar(); });
renderCart();

/* ================= 5b) CUENTA: iniciar sesión, registro y perfil ================= */
// Google, Facebook y correo/contraseña entran por Firebase Authentication (definido más abajo).
// Lo único que queda en este dispositivo (localStorage z18_users) es el teléfono de contacto,
// porque Firebase no lo pide para estos métodos de acceso.
// Favorita (⭐ del menú), preferencias e historial de pedidos viven en Firestore (users/{uid}) y se cargan al iniciar sesión.
const getUsers = () => { try { return JSON.parse(localStorage.getItem('z18_users')) || []; } catch (e) { return []; } };
const saveUsers = arr => { try { localStorage.setItem('z18_users', JSON.stringify(arr)); } catch (e) {} };
// ─── 🔥 ACCESO CON GOOGLE, FACEBOOK Y CORREO · Firebase Authentication ───
//  Para que funcione en la web publicada, en console.firebase.google.com → proyecto z18-web-64b28 → Authentication:
//   1) Settings → Authorized domains → agregá  z18-web.vercel.app
//   2) Sign-in method → habilitá «Google», «Facebook» Y «Correo electrónico/contraseña»
//      (Facebook además pide el App ID y el App secret de developers.facebook.com).
//   3) En tu app de Facebook → Facebook Login → Valid OAuth Redirect URIs → https://z18-web-64b28.firebaseapp.com/__/auth/handler
//   4) Firestore Database → Crear base de datos (modo Nativo) → elegí una región (ej. southamerica-east1).
//   5) Firestore → pestaña Rules → borrá lo que haya, pegá TODO el contenido del archivo firestore.rules y publicá.
//      ⚠️ Publicá las reglas ANTES de subir esta versión de la web: los topes, el bono y las misiones escriben campos nuevos.
//   6) Puntos Z: en Firestore creá la colección «codigos_puntos». Cada código es un documento cuyo ID es el código en MAYÚSCULAS
//      (ej. Z18-8F3K9Q) con dos campos: puntos (number, ej. 15) y usado (boolean, false). Usá códigos largos y al azar
//      (no Z18-0001, Z18-0002...) para que nadie pueda adivinarlos. Los códigos los crea Z18 a mano: la web no puede crearlos.
//   7) Misiones SEMANALES (Rescate de Miércoles y Combo Completo): cuando un cliente te escribe por WhatsApp para reclamarla, creás en la MISMA colección
//      «codigos_puntos» un código único y al azar que EMPIECE con el prefijo de la misión, con sus campos puntos (number) y usado (false):
//         Z18-M…  (ej. Z18-M84K)  → Rescate de Miércoles       ·          Z18-X…  (ej. Z18-X91W)  → Combo Completo
//      El cliente lo escribe en esa misión (Mi cuenta → Misiones Z18); la web valida el prefijo, suma los puntos y la deja «Completada esta semana».
//      Se renueva sola cada lunes 00:00 (hora de Montevideo). ⚠️ Los códigos comunes (paso 6) NO pueden empezar con Z18-M ni con Z18-X.
//      Podés subir la web y pegar las reglas (paso 5) en cualquier orden; lo ideal es pegar primero las reglas.
const FIREBASE_VERSION = '12.19.0';                  // firebase-app y firebase-auth SIEMPRE con la misma versión
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyADbG0ywKt-RAsaExZsGJ6dVXdI5iMsTkE",
  authDomain: "z18-web-64b28.firebaseapp.com",
  projectId: "z18-web-64b28",
  storageBucket: "z18-web-64b28.firebasestorage.app",
  messagingSenderId: "525311848484",
  appId: "1:525311848484:web:75a5e99938675aa32f68b1",
  measurementId: "G-F48SGPMW5Q"
};
const FB_CDN = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/`;
const IN_APP = /FBAN|FBAV|FB_IAB|Instagram|Line\/|Snapchat|MicroMessenger|TikTok|Bytedance/i.test(navigator.userAgent);   // navegador interno de una app (Instagram, Facebook…)

// El SDK se descarga recién al abrir el módulo de cuenta: la carta no carga peso extra.
let fb = null, fbLoading = null;
const loadFirebase = () => fbLoading || (fbLoading = (async () => {
  const [app, authLib, storeLib] = await Promise.all([
    import(FB_CDN + 'firebase-app.js'), import(FB_CDN + 'firebase-auth.js'), import(FB_CDN + 'firebase-firestore.js')
  ]);
  const ap = app.initializeApp(FIREBASE_CONFIG);
  const auth = authLib.getAuth(ap);
  auth.languageCode = 'es';
  const db = storeLib.getFirestore(ap);
  const google = new authLib.GoogleAuthProvider();
  google.setCustomParameters({ prompt: 'select_account' });            // deja elegir la cuenta (útil en celulares compartidos)
  const facebook = new authLib.FacebookAuthProvider();
  facebook.addScope('email');
  return (fb = { auth, db, providers: { Google: google, Facebook: facebook }, signInWithPopup: authLib.signInWithPopup, signOut: authLib.signOut,
                 signInWithEmailAndPassword: authLib.signInWithEmailAndPassword, createUserWithEmailAndPassword: authLib.createUserWithEmailAndPassword,
                 updateProfile: authLib.updateProfile,
                 // Favorita, preferencias, Puntos Z e historial: todo vive en Firestore (users/{uid}, users/{uid}/orders y codigos_puntos/{código})
                 doc: storeLib.doc, getDoc: storeLib.getDoc, setDoc: storeLib.setDoc, runTransaction: storeLib.runTransaction,
                 collection: storeLib.collection, query: storeLib.query, where: storeLib.where, orderBy: storeLib.orderBy, limit: storeLib.limit, getDocs: storeLib.getDocs,
                 updateDoc: storeLib.updateDoc,
                 serverTimestamp: storeLib.serverTimestamp });
})().catch(e => { fbLoading = null; throw e; }));

// Mensajes claros para el cliente (el detalle técnico queda en la consola del navegador)
const fbError = (e, provider) => {
  const code = (e && e.code) || '';
  console.error('[Z18] Firebase Auth (' + provider + '):', code || e);
  const hint = IN_APP ? ' Estás en el navegador de una app: abrí esta página en Chrome o Safari.' : '';
  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request': return 'Cerraste la ventana antes de terminar. Probá de nuevo cuando quieras.' + hint;
    case 'auth/popup-blocked': return `Tu navegador bloqueó la ventana de ${provider}. Permití las ventanas emergentes de este sitio y volvé a tocar el botón.` + hint;
    case 'auth/network-request-failed': return 'No hay conexión. Revisá tu internet e intentá de nuevo.';
    case 'auth/account-exists-with-different-credential': return 'Ese correo ya está registrado con otro método (por ejemplo Google). Entrá con ese método.';
    case 'auth/user-disabled': return 'Esta cuenta está deshabilitada. Escribinos por WhatsApp y lo resolvemos.';
    case 'auth/unauthorized-domain':
    case 'auth/operation-not-allowed':
    case 'auth/operation-not-supported-in-this-environment': return `El acceso con ${provider} todavía no está habilitado en este sitio. Por ahora usá tu correo y contraseña.`;
    default: return `No pudimos conectar con ${provider}. Probá de nuevo o usá tu correo.` + hint;
  }
};

// Mismo criterio que fbError(), pero para signInWithEmailAndPassword / createUserWithEmailAndPassword
const emailError = e => {
  const code = (e && e.code) || '';
  console.error('[Z18] Firebase Auth (correo):', code || e);
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password': return 'Correo o contraseña incorrectos.';
    case 'auth/invalid-email': return 'Ingresá un correo válido.';
    case 'auth/user-disabled': return 'Esta cuenta está deshabilitada. Escribinos por WhatsApp y lo resolvemos.';
    case 'auth/email-already-in-use': return 'Ese correo ya tiene una cuenta. Si te registraste con Google o Facebook, entrá con ese botón; si no, iniciá sesión con tu contraseña.';
    case 'auth/weak-password': return 'Usá una contraseña más segura (al menos 6 caracteres).';
    case 'auth/too-many-requests': return 'Demasiados intentos. Esperá un momento y probá de nuevo.';
    case 'auth/network-request-failed': return 'No hay conexión. Revisá tu internet e intentá de nuevo.';
    case 'auth/operation-not-allowed': return 'El acceso con correo y contraseña todavía no está habilitado en este sitio.';
    default: return 'No pudimos completar la acción. Probá de nuevo.';
  }
};

// ¿Es la misma cuenta? Las de Google/Facebook se reconocen por uid (o por correo); las de correo, por correo.
const sameAccount = (a, b) => (!!b.uid && a.uid === b.uid) || (!!b.email && !!a.email && a.email.toLowerCase() === b.email.toLowerCase());

// Arma el objeto de sesión a partir de un usuario de Firebase (login por correo, Google o Facebook)
const fromFirebaseUser = fu => {
  const pd = (fu.providerData || []).find(p => p && p.email);
  const email = (fu.email || (pd && pd.email) || '').trim();                        // Facebook a veces no comparte el correo
  const name = (fu.displayName || (email && email.split('@')[0]) || 'Cliente Z18').trim();
  const pic = /^https:\/\/[^"'\s)]+$/.test(fu.photoURL || '') ? fu.photoURL : '';
  const extra = getUsers().find(x => sameAccount(x, { uid: fu.uid, email }));       // teléfono guardado, y foto propia si la eligió
  return { name, email, phone: (extra && extra.phone) || '', avatar: (extra && extra.avatar) || pic, uid: fu.uid };
};
const loadOrThrow = async () => {
  if (fb) return fb;
  try { return await loadFirebase(); }
  catch (e) { console.error('[Z18] No se pudo cargar Firebase:', e); throw new Error('No pudimos conectar con el servicio de acceso. Revisá tu conexión e intentá de nuevo (si sigue igual, recargá la página).'); }
};

const AUTH = {
  // Correo y contraseña: Firebase Authentication (signInWithEmailAndPassword). El teléfono no lo pide
  // Firebase para este método, así que queda guardado en este dispositivo (localStorage z18_users).
  async login({ email, password }) {
    const f = await loadOrThrow();
    let cred;
    try { cred = await f.signInWithEmailAndPassword(f.auth, email.trim(), password); }
    catch (e) { throw new Error(emailError(e)); }
    return fromFirebaseUser(cred.user);
  },
  async register({ first, last, email, phone, password }) {
    const f = await loadOrThrow();
    const name = `${first} ${last}`.trim();
    let cred;
    try {
      cred = await f.createUserWithEmailAndPassword(f.auth, email.trim(), password);
      await f.updateProfile(cred.user, { displayName: name }).catch(() => {});   // si falla, esta sesión ya tiene el nombre igual
    } catch (e) { throw new Error(emailError(e)); }
    saveUsers([...getUsers(), { uid: cred.user.uid, email: cred.user.email, phone: phone.trim() }]);
    return { name, email: cred.user.email, phone: phone.trim(), uid: cred.user.uid };
  },
  // Google y Facebook: ventana emergente de Firebase (signInWithPopup) → nombre, correo y foto de la cuenta.
  async social(provider) {
    if (provider !== 'Google' && provider !== 'Facebook') throw new Error(`El acceso con ${provider} todavía no está disponible. Usá Google, Facebook o tu correo.`);
    const f = await loadOrThrow();                      // si el SDK ya está cargado no hay «await» antes del popup: así el navegador no lo bloquea
    let cred;
    try { cred = await f.signInWithPopup(f.auth, f.providers[provider]); }
    catch (e) { throw new Error(fbError(e, provider)); }
    return fromFirebaseUser(cred.user);
  }
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RULES = {                                     // cada regla devuelve '' si está bien, o el mensaje de error
  first: v => v.trim() ? '' : 'Ingresá tu nombre.',
  last: v => v.trim() ? '' : 'Ingresá tu apellido.',
  email: v => !v.trim() ? 'Ingresá tu correo electrónico.' : EMAIL.test(v.trim()) ? '' : 'Ingresá un correo válido, por ejemplo nombre@correo.com.',
  phone: v => v.replace(/\D/g, '').length >= 8 ? '' : 'Ingresá un teléfono válido (al menos 8 dígitos).',
  pass: v => v ? '' : 'Ingresá tu contraseña.',
  newpass: v => v.length >= 8 ? '' : 'Usá al menos 8 caracteres.',
  confirm: v => !v ? 'Confirmá tu contraseña.' : v === $('regPassword').value ? '' : 'Las contraseñas no coinciden.'
};

const GOOGLE = '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';

// Campo con etiqueta arriba (asterisco = obligatorio), mensaje de error accesible y ojo para ver la contraseña
const field = (id, name, label, { type = 'text', auto, rule, hint = '' }) => `
  <div>
    <label for="${id}" class="mb-1.5 block text-sm font-semibold text-ink">${label}<span class="text-fire" aria-hidden="true"> *</span></label>
    <div class="relative">
      <input id="${id}" name="${name}" type="${type}" required aria-required="true" autocomplete="${auto}" data-rule="${rule}"
        aria-describedby="${hint ? id + 'Hint ' : ''}${id}Err" class="inp ${type === 'password' ? 'inp-pw' : ''}"
        ${type === 'email' ? 'inputmode="email" autocapitalize="none" spellcheck="false"' : ''} ${type === 'text' ? 'autocapitalize="words"' : ''}>
      ${type === 'password' ? `<button type="button" data-eye="${id}" aria-label="Mostrar contraseña" class="absolute inset-y-0 right-0 grid w-12 place-items-center text-muted">${ico('eye-r')}</button>` : ''}
    </div>
    ${hint ? `<p id="${id}Hint" class="mt-1 text-xs text-muted">${hint}</p>` : ''}
    <p id="${id}Err" role="alert" class="err"></p>
  </div>`;

const submitBtn = txt => `<button type="submit" class="btn-fire flex min-h-12 w-full items-center justify-center rounded-xl px-4 text-sm">${txt}</button>`;
const social = title => `
  <p class="mb-3 mt-2 font-display text-2xl tracking-wide">${title}</p>
  <div class="grid grid-cols-2 gap-2">
    <button type="button" data-social="Google" class="soc soc-g">${GOOGLE}Google</button>
    <button type="button" data-social="Facebook" class="soc soc-f">${ico('facebook-f', 'text-lg')}Facebook</button>
  </div>`;

// Interruptor deslizante (el de «Modo claro» y el del tema del evento comparten esta plantilla): attrs = atributos extra del <input>, aro = clases extra de la pista
const interruptor = (id, attrs = '', aro = '') => `<label class="relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center">
        <input type="checkbox" id="${id}"${attrs} class="peer sr-only">
        <span class="absolute inset-0 rounded-full bg-hairline transition-colors peer-checked:bg-fire${aro}"></span>
        <span class="absolute left-1 h-5 w-5 rounded-full bg-white shadow-md transition-transform peer-checked:translate-x-5"></span>
      </label>`;
$('panes').innerHTML = `
  <form id="loginForm" data-pane="login" data-auth="login" novalidate class="space-y-5">
    <h2 id="loginTitle" class="font-display text-4xl tracking-wide">Iniciar sesión</h2>
    ${field('loginEmail', 'email', 'Correo electrónico', { type: 'email', auto: 'username', rule: 'email' })}
    ${field('loginPassword', 'password', 'Contraseña', { type: 'password', auto: 'current-password', rule: 'pass' })}
    <a href="mailto:${CONTACT}?subject=${encodeURIComponent('Recuperar mi contraseña')}" class="lnk inline-block text-sm">¿Olvidaste tu contraseña?</a>
    ${submitBtn('Iniciar sesión')}
    <p class="err ferr" role="alert"></p>
    ${social('O iniciá sesión con')}
    <p class="text-sm text-muted">¿Aún no estás registrado? <button type="button" data-go="register" class="lnk">Creá una cuenta</button></p>
  </form>

  <form id="regForm" data-pane="register" data-auth="register" novalidate hidden class="space-y-5">
    <h2 id="registerTitle" class="font-display text-4xl tracking-wide">Crear cuenta</h2>
    <div class="grid gap-5 sm:grid-cols-2">
      ${field('regFirst', 'first', 'Nombre', { auto: 'given-name', rule: 'first' })}
      ${field('regLast', 'last', 'Apellido', { auto: 'family-name', rule: 'last' })}
    </div>
    ${field('regEmail', 'email', 'Correo electrónico', { type: 'email', auto: 'email', rule: 'email' })}
    ${field('regPhone', 'phone', 'Teléfono / WhatsApp', { type: 'tel', auto: 'tel', rule: 'phone', hint: 'Para coordinar tu pedido por WhatsApp.' })}
    ${field('regPassword', 'password', 'Contraseña', { type: 'password', auto: 'new-password', rule: 'newpass', hint: 'Mínimo 8 caracteres.' })}
    ${field('regConfirm', 'confirm', 'Confirmar contraseña', { type: 'password', auto: 'new-password', rule: 'confirm' })}
    ${submitBtn('Crear cuenta')}
    <p class="err ferr" role="alert"></p>
    ${social('O registrate con')}
    <p class="text-sm text-muted">¿Ya tenés una cuenta? <button type="button" data-go="login" class="lnk">Iniciá sesión</button></p>
  </form>

  <div data-pane="account" hidden class="cta">
    <div class="cta-head">
      <div id="avatarFrame" class="relative">
        <div id="avatarView" class="grid place-items-center overflow-hidden rounded-full border-2 border-fire bg-cardbg bg-cover bg-center font-display text-fire"></div>
        <input type="file" id="avatarInput" accept="image/*" class="hidden">
      <button id="avatarEdit" type="button" aria-label="Cambiar foto de perfil" title="Cambiar foto de perfil"
        class="absolute bottom-0 right-0 z-10 grid h-8 w-8 place-items-center rounded-full border-2 border-darkbg bg-fire text-white shadow-lg transition hover:scale-110">
        ${ico('pencil', 'text-xs')}
      </button>
      </div>
      <div class="cta-quien">
        <h2 id="accountTitle" class="font-display tracking-wide">Mi cuenta</h2>
        <p id="accName"></p>
        <p id="leyendaBadge" class="badge-leyenda" hidden>${ico('crown')} Leyenda Z18</p>
      </div>
      <button type="button" class="cta-chip" data-cuenta-tab="puntos" aria-label="Ver mis Puntos Z"><b id="zChip">0</b><span>Puntos Z</span></button>
    </div>
    <div class="cta-tabs" role="group" aria-label="Secciones de Mi cuenta">
      <button type="button" data-cuenta-tab="puntos" aria-pressed="true" class="btn-fire">Puntos</button>
      <button type="button" data-cuenta-tab="premios" aria-pressed="false" class="">Premios</button>
      <button type="button" data-cuenta-tab="pedidos" aria-pressed="false" class="">Pedidos</button>
      <button type="button" data-cuenta-tab="ajustes" aria-pressed="false" class="">Ajustes</button>
    </div>

    <div data-tab="puntos" class="cta-pane">
    <div class="panel !p-4" id="puntosZ">
      <div class="text-center">
        <p id="zLabel" class="text-xs font-semibold uppercase tracking-wide text-muted">${ico('coins', 'text-gold')} Tus Puntos Z</p>
        <p id="zBalance" class="font-display text-6xl leading-none text-gold" aria-live="polite">0</p>
        <div id="zMeter" class="z-meter" role="progressbar" aria-label="Tus Puntos Z" aria-valuemin="0" aria-valuemax="${TOPE_Z}" aria-valuenow="0"><div id="zMeterFill" class="z-meter-fill"></div></div>
        <p id="zMeterTxt" class="mt-1 text-[11px] font-semibold text-muted"></p>
        <p id="zMaxMsg" class="z-max-msg" role="status" hidden>🔥 ¡Gastá tus puntos! No se pueden acumular más.</p>
        <p class="mt-1 text-xs text-muted">Cada $${PESOS_POR_PUNTO_Z} de compra = 1 Punto Z</p>
        <p id="zHito" class="mt-1 text-[11px] text-muted2"></p>
      </div>
      <form id="zCodeForm" class="mt-4" autocomplete="off" novalidate>
        <label for="zCode" class="mb-1 block text-xs font-semibold text-muted">¿Tenés un código de tu pedido?</label>
        <div class="flex gap-2">
          <input id="zCode" type="text" maxlength="40" inputmode="text" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Z18-XXXXXX" class="inp min-w-0 flex-1 uppercase tracking-wider">
          <button id="zCodeBtn" type="submit" class="btn-fire min-h-12 shrink-0 rounded-xl px-4 text-xs">Canjear Código</button>
        </div>
        <p id="zCodeMsg" role="status" aria-live="polite" class="mt-2 min-h-[1.25rem] text-xs"></p>
      </form>
    </div>

    <div id="misionesZ">
      <h3 class="mb-1 font-display text-2xl tracking-wide">Misiones Z18</h3>
      <p class="mb-3 text-xs text-muted">Completá misiones y ganá Puntos Z extra. Las semanales se canjean con un código que te entrega Z18 y se renuevan cada lunes.</p>
      <ul id="misionesList" class="space-y-3"></ul>
    </div>
    </div>

    <div data-tab="premios" class="cta-pane" hidden>
    <div id="zRewardsBox">
      <h3 class="mb-1 font-display text-2xl tracking-wide">Recompensas Z</h3>
      <p class="mb-3 text-xs text-muted">Tocá Canjear dos veces para confirmar. El producto se suma a tu carrito a $0.</p>
      <div id="zRewards" class="grid grid-cols-2 gap-3"></div>
    </div>
    </div>

    <div data-tab="pedidos" class="cta-pane" hidden>
    <div>
      <h3 class="mb-3 font-display text-2xl tracking-wide">Historial de pedidos</h3>
      <div id="orderHistory" class="space-y-3"></div>
      <div id="histMoreBox" class="mt-3" hidden>
        <button id="histMore" type="button" aria-controls="orderHistory" class="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-hairline text-sm font-bold text-ink transition hover:border-fire active:scale-95">Ver más ${ico('chevron-down', 'text-xs')}</button>
        <p id="histCount" role="status" aria-live="polite" class="mt-2 text-center text-xs text-muted2"></p>
      </div>
    </div>

    <div class="panel !p-4">
      <p class="mb-2 text-sm font-semibold text-ink">${ico('star', 'text-gold')} Mi hamburguesa favorita</p>
      <div id="favBox"></div>
    </div>
    </div>

    <div data-tab="ajustes" class="cta-pane" hidden>
    <div class="panel cta-datos !p-4"><p class="text-xs text-muted">Sesión iniciada como</p><p id="accMail" class="text-sm font-semibold text-ink"></p><p id="accPhone" class="text-sm text-muted"></p></div>
    <div class="panel !p-4">
      <p class="mb-3 text-sm font-semibold text-ink">${ico('sliders', 'text-fire')} Mis preferencias</p>
      <label for="payMethod" class="mb-1 block text-xs text-muted">Método de pago preferido</label>
      <select id="payMethod" class="inp">
        <option value="">Elegí uno...</option>
        <option value="Efectivo">Efectivo</option>
        <option value="Transferencia">Transferencia</option>
        <option value="Débito">Débito</option>
      </select>
      <label for="kitchenNotes" class="mb-1 mt-3 block text-xs text-muted">Notas habituales de cocina</label>
      <textarea id="kitchenNotes" rows="2" maxlength="200" placeholder="Ej: sin cebolla, extra salsa" class="inp"></textarea>
      <button id="prefsSave" type="button" class="btn-fire mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl text-xs">${ico('floppy-disk')} Guardar Cambios</button>
      <p id="prefsMsg" role="status" aria-live="polite" class="mt-2 text-center text-xs"></p>
    </div>

    <div class="flex items-center justify-between rounded-xl border border-cardborder bg-cardbg px-4 py-3">
      <span class="flex items-center gap-2 text-sm font-semibold text-ink">${ico('sun', 'text-gold')} Modo claro</span>
      ${interruptor('themeToggle')}
    </div>
    <div id="eventoRow" hidden class="!mt-2">
      <div class="flex items-center justify-between rounded-xl border border-cardborder bg-cardbg px-4 py-3">
        <span class="flex items-center gap-2 text-sm font-semibold text-ink"><span id="eventoEmoji" aria-hidden="true"></span><span id="eventoNombre">Tema del evento</span></span>
        ${interruptor('eventoToggle', ' aria-labelledby="eventoNombre"', ' peer-focus-visible:ring-2 peer-focus-visible:ring-gold')}
      </div>
    </div>
    <button id="logout" type="button" class="btn-fire flex min-h-12 w-full items-center justify-center rounded-xl px-4 text-sm">Cerrar sesión</button>
    </div>
  </div>`;

// Valida un campo: escribe el mensaje, marca aria-invalid y devuelve true si está bien
const check = i => {
  const msg = RULES[i.dataset.rule](i.value), out = $(i.id + 'Err');
  out.textContent = msg; out.classList.remove('ok');
  i.setAttribute('aria-invalid', String(!!msg));
  if (!msg && i.dataset.rule === 'confirm') { out.textContent = '✓ Las contraseñas coinciden'; out.classList.add('ok'); }
  return !msg;
};

// Sesión: solo nombre y correo en este dispositivo (nunca se guarda la contraseña)
try { user = JSON.parse(localStorage.getItem('z18_session')); } catch (e) { user = null; }
if (!user || typeof user.name !== 'string') user = null;
if (user) user.esLeyenda = user.esLeyenda === true;                      // las sesiones guardadas antes de este sistema no traen el campo
cargarEntrega();                                                         // datos de entrega: lo último que se usó en este dispositivo o los de la cuenta
// Guarda la sesión en este dispositivo: identidad + estatus Leyenda. El historial y las misiones viven solo en memoria.
const saveSession = () => { try { const { misiones, historial, ...s } = user; localStorage.setItem('z18_session', JSON.stringify(s)); } catch (e) {} };

const initials = n => ((n || 'Z18').trim().match(/\S+/g) || ['Z', '1', '8']).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const paintAvatar = () => {
  const el = $('avatarView');
  if (user && user.avatar) { el.style.backgroundImage = `url("${user.avatar}")`; el.textContent = ''; }
  else { el.style.backgroundImage = ''; el.textContent = user ? initials(user.name) : ''; }
};
const paintUser = () => {
  const b = $('accBtn');
  if (user && user.avatar) { b.replaceChildren(); b.style.backgroundImage = `url("${user.avatar}")`; b.classList.add('bg-cover', 'bg-center'); }
  else {
    b.style.backgroundImage = '';
    if (user) { const s = document.createElement('span'); s.className = 'font-display text-2xl leading-none'; s.textContent = (user.name || '?')[0].toUpperCase(); b.replaceChildren(s); }
    else b.innerHTML = ico('circle-user', 'text-2xl');
  }
  b.classList.toggle('!bg-fire', !!user); b.classList.toggle('!border-fire', !!user); b.classList.toggle('!text-white', !!user);
  b.setAttribute('aria-label', user ? 'Mi cuenta' : 'Iniciar sesión');
  $('accNameTop').textContent = user ? user.name : '';
  $('accName').textContent = user ? user.name : ''; $('accMail').textContent = user ? user.email : '';
  $('accPhone').textContent = user && user.phone ? user.phone : '';
  paintAvatar(); paintLeyenda();
  renderCart();                                       // el pedido de WhatsApp incluye tu nombre y teléfono
  programarAvisos();                                  // entró / salió alguien: la campanita cambia de avisos
  document.querySelectorAll('footer [data-pie]').forEach(b => { b.hidden = (b.dataset.pie === 'si') !== !!user; });   // con sesión, el pie ofrece «Mi cuenta»
};

const show = view => {
  document.querySelectorAll('[data-pane]').forEach(p => { p.hidden = p.dataset.pane !== view; });
  document.querySelectorAll('#auth .err').forEach(e => { e.textContent = ''; e.classList.remove('ok'); });
  document.querySelectorAll('#auth [aria-invalid]').forEach(i => i.removeAttribute('aria-invalid'));
  $('auth').dataset.view = view;
  $('auth').setAttribute('aria-labelledby', view + 'Title');
  (document.querySelector(`[data-pane="${view}"] input`) || $('logout')).focus();
};
const openAuth = (view = user ? 'account' : 'login') => {
  $('auth').classList.remove('hidden'); $('authOverlay').classList.remove('hidden'); $('auth').inert = false;
  lock(true); document.body.style.overflow = 'hidden'; show(view);
  loadFirebase().catch(() => {});                       // precarga el acceso con Google/Facebook para que la ventana abra al instante
  if (view === 'account') { verCuentaTab('puntos'); syncEvento(); histVisibles = HIST_INICIAL; renderHistory(); loadProfile(); }   // el historial arranca con los últimos 3; trae puntos, historial, favorita y preferencias desde Firestore
};
const closeAuth = () => {
  $('auth').classList.add('hidden'); $('authOverlay').classList.add('hidden'); $('auth').inert = true;
  lock(false); document.body.style.overflow = ''; $('accBtn').focus();
};

// ---- Upsell al finalizar el pedido: modal con 2 ofertas + límite de rechazos -----
//   A · el carrito ya trae papas fritas comunes («Papas fritas», combos, milanesas al plato o menú de reclutas) → ofrece Cheddar y Bacon sobre esas papas por $50
//   B · el carrito trae una hamburguesa y ninguna papa → ofrece una porción de «Papas fritas»; si la agrega, enseguida viene la A para esas papas
//   Sin hamburguesa ni papas (solo bebida, pizza, extras…) o con papas que ya traen cheddar y bacon, no se ofrece nada y el pedido sale directo a WhatsApp.
//   Qué papas trae cada renglón (papasDe) y la regla de la «Mejora de papas» (ajustarMejora) están más arriba, junto al carrito.

let rejectCountA = 0;       // veces que rechazó la oferta de $50 (cheddar y bacon sobre papas ya pedidas)
let rejectCountB = 0;       // veces que rechazó la oferta de las papas fritas ($180)
let activeUpsell = null;    // 'A' | 'B' | null: qué oferta está mostrando el modal ahora mismo
let upsellListoEn = 0;      // performance.now() desde el que se puede contestar: al pasar de la pregunta de las papas a la de la mejora, un doble toque en «Agregar» no contesta también la segunda
const upsellListo = () => performance.now() >= upsellListoEn;

// Manda el pedido a la pantalla de cocina (cocina.js). Devuelve el código de 4 letras con el que quedó («Pedido N° ABCD») o '' si no se pudo: el WhatsApp sale igual.
const notasCocina = () => [textoPago(), ...[...new Set(detalles.map(d => d.base))].flatMap(n => detallesDe(n).map(d => `${n} (${d.q}): ${d.texto}`)), $('note').value.trim(), user && kitchenNotes ? `Notas de cocina: ${kitchenNotes}` : ''].filter(Boolean).join('\n');
const avisarCocina = () => {
  try {
    if (!window.Z18Cocina) return '';
    const d = datosEntrega();
    return window.Z18Cocina.registrar({ nombre: d.nombre || NOMBRE_SIN_DATO, telefono: d.telefono, tipoEntrega: d.tipo, direccion: d.direccion, items: Object.entries(cart).map(([n, q]) => `${q} x ${n}`), notas: notasCocina(), total: total() }) || '';
  } catch (e) { console.error('[Z18] No se pudo avisar a la cocina:', e); return ''; }
};
const goToWhatsApp = () => {
  if (avisarCerrado() || avisarAgotados() || !validarPago()) return;
  updateSend();
  const snap = { items: Object.entries(cart).map(([n, q]) => ({ n, q, p: PRICE[n] })), total: total(), note: $('note').value.trim(), ...(detalles.length ? { det: limpiarDetalles(detalles) } : {}) };
  if (snap.items.length) guardarUltimo(snap);                           // «Lo de siempre»: el último pedido queda en este celular (sección «LO DE SIEMPRE»)
  const ref = avisarCocina();                                           // síncrono: window.open sigue dentro del toque del cliente (si no, el navegador bloquea la ventana)
  if (ref) $('send').href = waRaw(orderText(ref));                      // el mismo código que ve la cocina: cliente y local se entienden por «Pedido N° ABCD»
  window.open($('send').href, '_blank', 'noopener');
  if (ref) empezarSeguimiento();
  if (user && user.uid && snap.items.length) recordOrder(snap).catch(e => console.error('[Z18] No se pudo guardar el pedido en el historial:', e));
};
// Guarda el pedido en el historial del cliente (Firestore: users/{uid}/orders) y lo vuelve a leer para mostrarlo
const recordOrder = async snap => {
  const uid = user.uid, f = await loadOrThrow();
  await f.setDoc(f.doc(f.collection(f.db, 'users', uid, 'orders')), { ...snap, createdAt: f.serverTimestamp() });
  loadProfile();
};

// Devuelve true si dejó el modal abierto con una oferta; false si no corresponde ninguna (bloqueada, ya la tiene, sin hamburguesa ni papas, o las papas ya traen cheddar y bacon)
const openUpsell = () => {
  const papas = papasEnCarrito();
  if (papas === 'comunes') {
    if (rejectCountA >= 2 || cart[UPSELL_A_NAME] || sinStock(UPSELL_A_NAME)) return false;
    activeUpsell = 'A';
    $('upsellText').innerHTML = `¿Deseas agregar <b class="text-ink">Cheddar y Bacon</b> a tus papas por <b class="text-gold">${money(PRICE[UPSELL_A_NAME])}</b>?`;
  } else if (papas === 'hamburguesa') {
    if (rejectCountB >= 2 || sinStock(UPSELL_B_NAME)) return false;
    activeUpsell = 'B';
    $('upsellText').innerHTML = `<b class="upsell-incluye">🍟 Tu hamburguesa ya viene con papas fritas</b>¿Querés sumar una porción <b class="text-ink">extra</b> de <b class="text-ink">Papas fritas</b> por <b class="text-gold">${money(PRICE[UPSELL_B_NAME])}</b>?`;
  } else return false;                                              // 'cheddar': todas las papas ya traen cheddar y bacon · 'ninguna': ni papas ni hamburguesa
  $('upsell').classList.remove('hidden'); $('upsellOverlay').classList.remove('hidden'); $('upsell').inert = false;
  lock(true); document.body.style.overflow = 'hidden'; $('upsellNo').focus();
  return true;
};
const closeUpsell = () => {
  $('upsell').classList.add('hidden'); $('upsellOverlay').classList.add('hidden'); $('upsell').inert = true;
  lock(false); document.body.style.overflow = '';
};
const rejectUpsell = () => {
  if (activeUpsell === 'A') rejectCountA++; else if (activeUpsell === 'B') rejectCountB++;
  activeUpsell = null;
  closeUpsell(); goToWhatsApp();
};
const acceptUpsell = () => {
  const oferta = activeUpsell;
  activeUpsell = null;
  if (oferta === 'A') change(UPSELL_A_NAME, 1); else if (oferta === 'B') change(UPSELL_B_NAME, 1);
  if (oferta === 'B' && openUpsell()) { upsellListoEn = performance.now() + 450; return; }   // ya tiene papas: sigue la mejora con cheddar y bacon (el mismo cartel, otra pregunta)
  closeUpsell(); goToWhatsApp();
};
$('send').addEventListener('click', e => {
  if (!count()) return;                      // carrito vacío: el botón ya está deshabilitado
  e.preventDefault();
  if (avisarCerrado() || avisarAgotados()) return;
  if (!validarEntrega(true)) { toast('Completá tus datos para enviar el pedido.', 2600); return; }   // sin nombre, teléfono y entrega la cocina no puede preparar ni entregar
  if (!validarPago()) return;
  if (!openUpsell()) goToWhatsApp();          // ofertas bloqueadas o ya agregadas: directo a WhatsApp
});
$('upsellNo').onclick = () => { if (!upsellListo()) return; vibrate(); rejectUpsell(); };
$('upsellYes').onclick = () => { if (!upsellListo()) return; vibrate(); acceptUpsell(); };
$('upsellOverlay').onclick = () => { if (upsellListo()) rejectUpsell(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('upsell').classList.contains('hidden') && upsellListo()) rejectUpsell(); });
/* ── Perfil: favorita (⭐ del menú), Puntos Z, preferencias e historial — todo en Firestore ── */
const PAY_METHODS = ['Efectivo', 'Transferencia', 'Débito'];
const FAV_ITEMS = [...MENU.burgers];                                   // las hamburguesas que llevan estrella (Crispy BBQ incluida)

/* ══════════════════════════════ PUNTOS Z ═══════════════════════════════════════════
   Cómo funciona, de punta a punta:
     1. El cliente hace un pedido y Z18 le entrega un CÓDIGO de un solo uso (ej. Z18-8F3K9Q) con los puntos que le tocan
        ($25 = 1 punto). Cada código es un documento de Firestore:   codigos_puntos/{CÓDIGO}  →  { puntos: 15, usado: false }
     2. El cliente lo escribe en "Mi cuenta" y validarCodigoZ() lo valida EN LA NUBE, lo "quema" (usado = true) y le suma los
        puntos a su cuenta (users/{uid}.points) en UNA SOLA operación atómica (transacción): si dos personas ingresan el mismo
        código a la vez, solo una lo consigue, y un código nunca queda quemado sin haber dado sus puntos.
     3. El saldo vive en Firestore, atado a la cuenta del cliente (NO en el celular): editar localStorage no sirve de nada.
        Las reglas de Firestore (paso 5 de las instrucciones, arriba) impiden subir los puntos "a mano".
     4. Topes y estatus: la billetera no pasa de 1000 Puntos Z; al acumular 500 (históricos) se regalan +30; al tocar 1000 por primera
        vez se enciende el estatus «Leyenda Z18» (marco dorado + insignia) y ya NO se apaga. Las Misiones Z18 suman puntos extra. */
let canjeArmado = null, canjeTimer = null, canjeando = false;         // recompensa que espera la 2ª pulsación / canje en curso
class ErrorZ extends Error { constructor(msg, tope = false) { super(msg); this.tope = tope; } }   // errores "para mostrar" al cliente (código inexistente, ya usado, tope de puntos...)
const ptsTxt = n => `${n} ${n === 1 ? 'Punto Z' : 'Puntos Z'}`;
const CODIGO_Z_RE = /^[A-Z0-9][A-Z0-9_-]{2,39}$/;                      // letras, números, guion y guion bajo (un "/" rompería la ruta del documento)

// Mensaje debajo del campo del código (error en rojo, éxito en dorado)
const msgCodigoZ = (texto, ok) => { const m = $('zCodeMsg'); m.textContent = texto; m.className = 'mt-2 min-h-[1.25rem] text-xs ' + (ok ? 'font-semibold text-gold' : 'err'); };

/* ── Billetera de Puntos Z: tope de 1000, bono de los 500 y estatus Leyenda ──────────────────────────────────────────────
   ESTRUCTURA DE LA CUENTA · documento de Firestore  users/{uid}
     points          Puntos Z disponibles (0 … TOPE_Z). Suben con un código o una misión; bajan al canjear una recompensa.
     lifetimePoints  Puntos Z acumulados de toda la vida (solo suben, no bajan al canjear). Al llegar a 500 se cobra el bono de +30.
     bono500         true cuando ya se cobró el bono de los 500 (una sola vez por cuenta).
     esLeyenda       true al llegar a 1000 PTS por primera vez. NUNCA se apaga: si después canjea y baja de 1000, el estatus se queda.
     lastCode        último código canjeado (las reglas de Firestore lo usan para validar el aumento de puntos).
     mis_primerImpacto · mis_embajador   true = misión de «1 vez por cuenta» ya reclamada.
     semMartes · semCombo   NÚMERO DE SEMANA (ver semanaDe) en que se canjeó el código de Rescate de Miércoles / de Combo Completo (0 = nunca).
                            («semMartes» es un nombre histórico, de cuando la misión era del martes: se conserva a propósito para no tocar las cuentas
                            que ya existen ni las reglas de Firestore. Es el campo de «Rescate de Miércoles».)
                            La misión está «Completada» mientras ese número sea el de la semana en curso; cada lunes 00:00 (hora de Montevideo)
                            la semana cambia y la misión vuelve a estar disponible, sin escribir nada. Solo pueden subir (lo exigen las reglas).
     (Si una cuenta vieja trae marcas de misiones de versiones anteriores, la web las ignora.)
   OBJETO DE SESIÓN · variable global `user`
     { name, email, phone, avatar, uid,
       esLeyenda: false,                       ← Estatus VIP permanente (se guarda en este dispositivo y en Firestore)
       misiones:  { primerImpacto: { completada: false }, embajador: { completada: false },
                    rescateMiercoles: { semana: 0 }, comboCompleto: { semana: 0 } },                                 ← solo en memoria
       historial: [ { id, fecha, total, items: [{ n, q }] } ] }                                                      ← solo en memoria */
const MSG_TOPE = `⚠️ Puntos no canjeados. Puntos máximos registrados. Inténtalo de nuevo cuando tengas menos de ${TOPE_Z} pts.`;

// Lee el saldo de un documento users/{uid} (las cuentas viejas no traen los campos nuevos). El saldo nunca pasa del tope.
const leerBilletera = (d = {}) => {
  const bruto = Number.isInteger(d.points) && d.points > 0 ? d.points : 0;
  const lifetime = Number.isInteger(d.lifetimePoints) && d.lifetimePoints >= 0 ? d.lifetimePoints : bruto;   // cuenta vieja: lo acumulado = su saldo
  return { points: Math.min(TOPE_Z, bruto), lifetime, bono500: d.bono500 === true, esLeyenda: d.esLeyenda === true };
};

// Suma `puntos` a la billetera. Pura (no toca Firestore): devuelve el estado nuevo.
//   · nunca pasa de TOPE_Z (lo que sobra no entra)   · el bono de +30 entra una sola vez, cuando lo acumulado llega a 500
//   · esLeyenda se enciende al tocar el tope y NO se apaga nunca
const sumarPuntos = (w, puntos) => {
  let points = w.points, lifetime = w.lifetime, bono500 = w.bono500, bono = 0;
  const acreditados = Math.max(0, Math.min(puntos, TOPE_Z - points));
  points += acreditados; lifetime += acreditados;
  if (!bono500 && lifetime >= HITO_Z && points < TOPE_Z) {                      // si la billetera está llena el bono espera al próximo canje de puntos
    bono = Math.min(BONO_HITO_Z, TOPE_Z - points);
    points += bono; lifetime += bono; bono500 = true;
  }
  return { points, lifetime, bono500, esLeyenda: w.esLeyenda || points >= TOPE_Z, acreditados, bono, perdidos: puntos - acreditados };
};

// Qué se escribe en users/{uid} cuando entran puntos (misma forma para códigos y misiones)
const camposBilletera = r => ({ points: r.points, lifetimePoints: r.lifetime, bono500: r.bono500, ...(r.esLeyenda ? { esLeyenda: true } : {}) });

// Frase del resultado: lo sumado, el bono de los 500 y lo que el tope dejó afuera
const textoCredito = (r, puntos) => {
  let t = `¡Sumaste ${ptsTxt(r.acreditados)}!`;
  if (r.bono) t = `¡Sumaste ${ptsTxt(r.acreditados)} + ${r.bono} de bono por llegar a ${HITO_Z} acumulados!`;
  if (r.perdidos > 0) t += ` El máximo es ${TOPE_Z}: ${ptsTxt(r.perdidos)} no entraron.`;
  return `${t} Ahora tenés ${ptsTxt(r.points)}.`;
};

/* ── Estatus Leyenda Z18 ───────────────────────────────────────────────────────────────────────────── */
// Marco dorado/fuego en el avatar (menú y «Mi cuenta») + insignia «Leyenda Z18». Solo mira user.esLeyenda.
const paintLeyenda = () => {
  const on = !!(user && user.esLeyenda === true);
  $('accBtn').classList.toggle('acc-leyenda', on);
  $('avatarFrame').classList.toggle('avatar-leyenda', on);
  $('leyendaBadge').hidden = !on;
};
// Se llama una sola vez, cuando la billetera toca el tope por primera vez: inyecta esLeyenda: true en el objeto del usuario.
const marcarLeyenda = () => {
  if (!user || user.esLeyenda === true) return false;
  user.esLeyenda = true; saveSession(); paintLeyenda();
  toast(`👑 ¡Llegaste a ${TOPE_Z} Puntos Z! Ya sos Leyenda Z18, para siempre.`, 6000);
  return true;
};

/* ── Misiones Z18 ─────────────────────────────────────────────────────────────────────────────────────
   Hay dos tipos de misión:
   · AUTOMÁTICAS (1 vez por cuenta): «Primer Impacto» y «Embajador Z18». Se validan con el historial de pedidos de la cuenta (obtenerHistorial) o
     con la validación de redes. Cuando se cumplen aparece «Completada»; el cliente toca CANJEAR → modal de confirmación → CONFIRMAR: se aplica el
     código de la misión, se suman los puntos (UNA transacción de Firestore), se muestra el código y la misión queda bloqueada para siempre.
   · SEMANALES: «Rescate de Miércoles» y «Combo Completo». Las controla Z18 (la web no puede saber si hubo una compra de verdad), así que funcionan con un
     CÓDIGO que entrega Z18, con el mismo circuito de Puntos Z:
       1. El cliente hace su pedido (Rescate de Miércoles: un miércoles o jueves · Combo Completo: un pedido con un extra) y escribe por WhatsApp para reclamar.
          El DÍA lo controla Z18 al entregar el código: ni la web ni las reglas lo comprueban (lunes y martes el local está cerrado). Lo único que se hace
          cumplir por código es «1 vez por semana».
       2. Z18 crea en Firestore (colección «codigos_puntos») un código único y al azar con el PREFIJO de la misión:
            Z18-M…  (ej. Z18-M84K)  → Rescate de Miércoles       ·          Z18-X…  (ej. Z18-X91W)  → Combo Completo
          con sus campos puntos (los que corresponden a esa compra) y usado: false, y se lo pasa al cliente.
       3. El cliente lo escribe en la misión que corresponde («Mi cuenta» → Misiones Z18). La web valida el PREFIJO (un Z18-X… no sirve en el Miércoles,
          ni al revés, ni un código común), quema el código y suma los puntos en UNA transacción (validarCodigoZ con `mision`), y deja la misión
          «Completada esta semana» (campo semMartes / semCombo = número de la semana en curso).
       4. RESETEO SEMANAL: la semana va de lunes 00:00 a domingo 24:00 (hora de Montevideo). Cada lunes el número de semana cambia solo y las dos
          misiones vuelven a estar disponibles (no hay nada que borrar ni ningún proceso programado). El cliente repite el proceso la semana siguiente.
     Las reglas de Firestore (firestore.rules) hacen cumplir lo mismo en el servidor: un código con prefijo solo suma si, en la misma operación, queda
     marcada la semana en curso de SU misión (y antes no lo estaba): una vez por semana por misión, aunque alguien salte esta pantalla.
     ⚠️ Los códigos comunes de Puntos Z NO pueden empezar con Z18-M ni Z18-X (esos prefijos son de las misiones semanales).
   ⚠️ Las dos automáticas siguen apoyándose en datos que la web misma registra, por eso valen poco (+20 y +15), se cobran una sola vez por cuenta
      y las reglas de Firestore (firestore.rules) ponen ese tope. Los pedidos de solo canjes ($0) no cuentan como compra. */
const MISION_PREGUNTA = '¿Querés reclamar la recompensa de esta misión? Solo se puede realizar 1 vez por cuenta.';
const MISION_SEMANAL_TXT = 'Solicitá esta recompensa por WhatsApp al enviar tu pedido';

/* Semanas de Z18 (semanaDe, lunesDe, fechaCorta…): están más arriba, en «RELOJ DE MONTEVIDEO» (lunes 00:00 a domingo 24:00, hora de Montevideo). */

const MISIONES = [
  { id: 'primerImpacto', nombre: 'Primer Impacto',    icono: 'bolt',         codigo: 'Z18-PRIMERIMPACTO', puntos: 20, campo: 'mis_primerImpacto',
    req: 'Hacé tu 1.er pedido registrado.' },
  // Semanales: se canjean con un código de Z18 que empieza con `prefijo`; `campo` guarda el número de semana del último canje.
  // `etiqueta` = la recompensa que se muestra a la derecha (los puntos reales son los del código que entrega Z18).
  { id: 'rescateMiercoles', nombre: 'Rescate de Miércoles', icono: 'calendar-day', semanal: true, prefijo: 'Z18-M', campo: 'semMartes', etiqueta: '+10 PTS',   // campo y prefijo: ver «semMartes» más arriba
    req: 'Hacé un pedido un miércoles o jueves y ganá +10 Puntos Z.' },
  { id: 'comboCompleto', nombre: 'Combo Completo',    icono: 'utensils',     semanal: true, prefijo: 'Z18-X', campo: 'semCombo',  etiqueta: '+10 PTS',
    req: 'Pedí con un extra: aderezo, postre o adicional (huevo, bacon, cheddar, medallón).' },
  { id: 'embajador',     nombre: 'Embajador Z18',     icono: 'share-nodes',  codigo: 'Z18-EMBAJADOR',     puntos: 15, campo: 'mis_embajador',
    req: 'Seguinos en TikTok e Instagram y validá tus redes.' }
];
const MISIONES_AUTO = MISIONES.filter(m => !m.semanal);                                  // las que se reclaman con el botón CANJEAR y el modal de confirmación
const MISIONES_SEM = MISIONES.filter(m => m.semanal);                                    // las que se canjean con el código de Z18 (prefijo Z18-M… / Z18-X…)
// Estado de las semanales en pantalla (solo en memoria): lo que el cliente escribió, el último mensaje, si se está verificando un código, y la semana que se dibujó
let semBorrador = {}, semMsg = {}, semEnCurso = {}, semVista = null, lunesTimer = null;
const REDES = [['tiktok', 'TikTok', 'https://www.tiktok.com/@z18oficial'], ['instagram', 'Instagram', 'https://www.instagram.com/z18_oficial']];

// ── Historial de compras ──
const msDe = ts => { try { return ts && typeof ts.toDate === 'function' ? ts.toDate().getTime() : (typeof ts === 'number' ? ts : null); } catch (e) { return null; } };
const normalizarPedido = o => ({
  id: o.id, fecha: msDe(o.createdAt), total: Number(o.total) || 0,
  items: (o.items || []).map(it => ({ n: String(it.n).replace(REWARD_SUFFIX, ''), q: Number(it.q) || 0 }))
});
const obtenerHistorial = () => userOrders.map(normalizarPedido);

// ── «Validación de redes» (Embajador): Z18 no puede comprobar si seguiste las cuentas, así que se valida al abrir las dos ──
const redesKey = () => 'z18_redes_' + (user && user.uid || '');
const leerRedes = () => { try { return JSON.parse(localStorage.getItem(redesKey())) || {}; } catch (e) { return {}; } };
const marcarRed = red => { const r = leerRedes(); r[red] = true; try { localStorage.setItem(redesKey(), JSON.stringify(r)); } catch (e) {} setTimeout(paintMisiones, 80); };

// ── Validación (solo las misiones automáticas): ¿se cumple? → { cumple, progreso, meta, puntos } ──
const evaluarMision = (m, historial) => {
  switch (m.id) {
    case 'primerImpacto': { const compras = historial.filter(o => o.total > 0).length;   // un pedido solo de canjes ($0) no es una compra
      return { cumple: compras >= 1, progreso: Math.min(compras, 1), meta: 1, puntos: m.puntos }; }
    case 'embajador': { const r = leerRedes(), n = REDES.filter(([k]) => r[k]).length; return { cumple: n >= REDES.length, progreso: n, meta: REDES.length, puntos: m.puntos }; }
  }
  throw new Error('Misión sin validación automática: ' + (m && m.id));                  // las semanales nunca llegan acá (se canjean con un código)
};

// ¿Ya la reclamó? (el campo de la cuenta es true) · Solo mira las automáticas: las semanales guardan un número de semana, no un true.
const misionReclamada = (m, d) => !!m.campo && !m.semanal && d[m.campo] === true;
const semanaGuardada = v => (Number.isInteger(v) && v > 0 ? v : 0);                    // número de semana del último canje (0 = nunca; un valor raro cuenta como 0)
// Estado de las misiones que trae la cuenta: las automáticas { completada } y las semanales { semana }
const leerMisiones = (d = {}) => Object.fromEntries(MISIONES.map(m => [m.id, m.semanal ? { semana: semanaGuardada(d[m.campo]) } : { completada: misionReclamada(m, d) }]));
const estadoMision = m => {
  const ev = evaluarMision(m, obtenerHistorial()), hecha = !!(misionesZ[m.id] && misionesZ[m.id].completada);
  return { ...ev, estado: hecha ? 'hecha' : ev.cumple ? 'lista' : 'pend' };
};
// Semanales: ¿ya la canjeó en la semana en curso? (el lunes 00:00 la semana cambia y vuelve a estar disponible)
const semanalHecha = m => semanaGuardada(misionesZ[m.id] && misionesZ[m.id].semana) >= semanaDe(Date.now());

// Tarjeta de una misión SEMANAL (Rescate de Miércoles, Combo Completo): se pide por WhatsApp, Z18 entrega un código con prefijo (Z18-M… / Z18-X…)
// y se canjea acá, en SU misión. Queda «Completada esta semana» hasta el lunes. El texto escrito y los mensajes se pintan aparte (pintarSemanales),
// por DOM: nada de lo que escribe el cliente se mete en el HTML.
const CLS_SEM_MSG = 'mt-2 min-h-[1.25rem] text-xs';
// Cabecera de toda tarjeta de misión (la automática y la semanal): ícono + nombre, el requisito y lo que da (pts = «+20 PTS», «+10 PTS»…)
const misionCabecera = (m, pts) => `
    <div class="flex items-start justify-between gap-3">
      <div class="min-w-0">
        <p class="flex items-center gap-2 text-sm font-bold text-ink">${ico(m.icono, 'text-gold')} ${m.nombre}</p>
        <p class="mt-0.5 text-xs leading-snug text-muted">${m.req}</p>
      </div>
      <span class="mision-pts">${pts}</span>
    </div>`;
const misionSemanalCard = m => {
  const hecha = semanalHecha(m), enCurso = !!semEnCurso[m.id];
  const cabecera = misionCabecera(m, m.etiqueta);
  if (hecha) return `
  <li class="mision mision-hecha mision-semanal" data-mision-id="${m.id}">${cabecera}
    <div class="mt-2 flex items-center justify-between gap-2"><span class="mision-estado">${ico('lock')} Completada esta semana</span></div>
    <p data-sem-msg="${m.id}" role="status" aria-live="polite" class="${CLS_SEM_MSG}"></p>
    <p class="mt-1 text-[11px] text-muted2">Se renueva el lunes ${fechaCorta(lunesDe(semanaDe(Date.now()) + 1))}</p>
  </li>`;
  return `
  <li class="mision mision-semanal" data-mision-id="${m.id}">${cabecera}
    <p class="mision-wa mt-2">${ico('whatsapp')}<span>${MISION_SEMANAL_TXT}</span></p>
    <form data-sem-form="${m.id}" class="mt-2" autocomplete="off" novalidate>
      <label for="semCode-${m.id}" class="mb-1 block text-xs font-semibold text-muted">Tu código (empieza con ${m.prefijo})</label>
      <div class="flex gap-2">
        <input id="semCode-${m.id}" data-sem-input="${m.id}" type="text" maxlength="40" inputmode="text" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${m.prefijo}…" class="inp min-w-0 flex-1 uppercase tracking-wider"${enCurso ? ' readonly' : ''}>
        <button type="submit" data-sem-btn="${m.id}" class="btn-fire min-h-12 shrink-0 rounded-xl px-4 text-xs"${enCurso ? ' disabled' : ''}>Canjear</button>
      </div>
      <p data-sem-msg="${m.id}" role="status" aria-live="polite" class="${CLS_SEM_MSG}"></p>
    </form>
    <p class="mt-1 text-[11px] text-muted2">1 vez por semana · se renueva cada lunes</p>
  </li>`;
};
// Mensaje debajo del campo de una misión semanal (error en rojo, éxito en dorado). Queda guardado en semMsg para sobrevivir a un repintado.
const pintarMsgSem = m => {
  const el = document.querySelector(`[data-sem-msg="${m.id}"]`), s = semMsg[m.id];
  if (!el) return;
  el.textContent = s ? s.t : '';
  el.className = CLS_SEM_MSG + (s ? (s.ok ? ' font-semibold text-gold' : ' err') : '');
};
const msgSemanal = (m, texto, ok) => { if (texto) semMsg[m.id] = { t: texto, ok: !!ok }; else delete semMsg[m.id]; pintarMsgSem(m); };

// Tarjeta de una misión automática: estado (En progreso / Completada / Reclamada), recompensa y botón CANJEAR
const misionCard = m => {
  if (m.semanal) return misionSemanalCard(m);
  const e = estadoMision(m), pts = `+${m.puntos} PTS`;
  const estado = e.estado === 'hecha' ? `${ico('lock')} Reclamada`
    : e.estado === 'lista' ? `${ico('check')} Completada` : `En progreso · ${e.progreso}/${e.meta}`;
  const redes = m.id === 'embajador' && e.estado === 'pend'
    ? `<div class="mt-2 flex flex-wrap gap-2">${REDES.map(([k, nombre, url]) =>
        `<a href="${url}" target="_blank" rel="noopener" data-red="${k}" class="mision-red${leerRedes()[k] ? ' ok' : ''}">${ico(k)} ${nombre}${leerRedes()[k] ? ' ' + ico('check') : ''}</a>`).join('')}</div>` : '';
  const accion = e.estado === 'lista' ? `<button type="button" data-mision="${m.id}" class="btn-fire min-h-10 shrink-0 rounded-lg px-4 text-xs">CANJEAR</button>`
    : e.estado === 'hecha' ? `<span class="mision-code" title="Código aplicado">${m.codigo}</span>` : '';
  return `
  <li class="mision mision-${e.estado}" data-mision-id="${m.id}">${misionCabecera(m, pts)}
    ${redes}
    <div class="mt-2 flex items-center justify-between gap-2">
      <span class="mision-estado">${estado}</span>${accion}
    </div>
    <p class="mt-1 text-[11px] text-muted2">1 vez por cuenta</p>
  </li>`;
};
// Reseteo semanal: se repinta solo el lunes 00:00:01 (hora de Montevideo) por si la pantalla quedó abierta de un domingo a un lunes
const programarLunes = () => {
  clearTimeout(lunesTimer);
  lunesTimer = alCabo(paintMisiones, lunesDe(semanaDe(Date.now()) + 1) - Date.now());
};
const paintMisiones = () => {
  programarAvisos();                                                                  // el estado de las misiones cambió: la campanita se entera
  if (!user) return;
  user.misiones = misionesZ; user.historial = obtenerHistorial();                     // estructura del objeto de usuario (ver arriba)
  const sem = semanaDe(Date.now());
  if (semVista !== null && semVista !== sem) semMsg = {};                             // empezó otra semana: los mensajes de la anterior ya no valen
  semVista = sem;
  const act = document.activeElement;                                                 // un repintado no le borra al cliente lo que está escribiendo ni le saca el foco
  const foco = act && act.dataset && act.dataset.semInput ? { id: act.dataset.semInput, a: act.selectionStart, b: act.selectionEnd } : null;
  $('misionesList').innerHTML = MISIONES.map(misionCard).join('');
  MISIONES_SEM.forEach(m => { const i = document.querySelector(`[data-sem-input="${m.id}"]`); if (i) i.value = semBorrador[m.id] || ''; pintarMsgSem(m); });
  if (foco) { const i = document.querySelector(`[data-sem-input="${foco.id}"]`); if (i && !i.readOnly) { i.focus({ preventScroll: true }); try { i.setSelectionRange(foco.a, foco.b); } catch (e) {} } }
  programarLunes();
};

// ── Reclamar (solo misiones automáticas): UNA transacción — revisa que no esté reclamada, aplica el tope/bono, suma los puntos y marca la misión ──
const reclamarMision = async m => {
  if (!m || m.semanal || !m.campo) throw new ErrorZ(MISION_SEMANAL_TXT + '.');         // las semanales no se reclaman con este botón: se canjean con un código
  const e = estadoMision(m);
  if (e.estado === 'hecha') throw new ErrorZ('Esta misión ya fue reclamada.');
  if (e.estado !== 'lista') throw new ErrorZ('Todavía no cumplís los requisitos de esta misión.');
  if (puntosZ >= TOPE_Z) throw new ErrorZ(MSG_TOPE, true);
  const f = await loadOrThrow(), uid = user.uid, ref = f.doc(f.db, 'users', uid), nombre = user.name, email = user.email;
  const r = await f.runTransaction(f.db, async tx => {
    const s = await tx.get(ref), d = s.exists() ? s.data() : {};
    if (misionReclamada(m, d)) throw new ErrorZ('Esta misión ya fue reclamada.');
    const w = leerBilletera(d);
    if (w.points >= TOPE_Z) throw new ErrorZ(MSG_TOPE, true);
    const res = sumarPuntos(w, e.puntos);
    tx.set(ref, { ...camposBilletera(res), [m.campo]: true, nombre, email }, { merge: true });
    return res;
  });
  return { r, puntos: e.puntos };
};

// ── Modal de confirmación ──
let misionActiva = null, reclamando = false, misionFoco = null;
const misionView = (titulo, html) => { $('misionTitle').textContent = titulo; $('misionBody').innerHTML = html; };
const mostrarMision = () => {
  $('misionModal').classList.remove('hidden'); $('misionOverlay').classList.remove('hidden'); $('misionModal').inert = false;
  $('auth').inert = true;                                                             // mientras el modal está abierto, «Mi cuenta» queda quieta detrás
};
const cerrarMision = () => {
  $('misionModal').classList.add('hidden'); $('misionOverlay').classList.add('hidden'); $('misionModal').inert = true;
  $('auth').inert = $('auth').classList.contains('hidden');
  misionActiva = null;
  const f = misionFoco && document.contains(misionFoco) ? misionFoco : $('misionesList').querySelector('button, a');
  misionFoco = null; if (f && f.focus) f.focus({ preventScroll: true });
};
const abrirMision = id => {
  const m = MISIONES_AUTO.find(x => x.id === id);                                     // las semanales no tienen botón CANJEAR ni modal: llevan su propio campo de código
  if (!m || reclamando) return;
  const e = estadoMision(m);
  if (e.estado !== 'lista') return;
  misionActiva = m; misionFoco = document.activeElement;
  misionView(m.nombre, `
    <p id="misionText" class="mb-2 text-sm leading-relaxed text-muted">${MISION_PREGUNTA}</p>
    <p class="mb-5 text-sm text-ink">Recompensa: <b class="text-gold">+${e.puntos} PTS</b></p>
    <div class="grid grid-cols-2 gap-3">
      <button id="misionNo" type="button" class="flex min-h-12 items-center justify-center rounded-xl border border-cardborder px-4 text-sm font-semibold text-muted transition hover:border-hairline">CANCELAR</button>
      <button id="misionYes" type="button" class="btn-fire flex min-h-12 items-center justify-center rounded-xl px-4 text-sm">CONFIRMAR</button>
    </div>`);
  mostrarMision(); $('misionNo').focus();
};
const confirmarMision = async () => {
  const m = misionActiva;
  if (!m || reclamando) return;
  reclamando = true; $('misionYes').disabled = true; $('misionNo').disabled = true; $('misionYes').textContent = 'APLICANDO…';
  try {
    const { r, puntos } = await reclamarMision(m);
    puntosZ = r.points; lifetimeZ = r.lifetime; bono500Z = r.bono500;
    misionesZ[m.id] = { completada: true };
    if (r.esLeyenda) marcarLeyenda();
    paintProfile(); paintPuntosZ(true);
    misionView('¡Misión cumplida!', `
      <p class="text-sm text-muted">Aplicamos el código de <b class="text-ink">${m.nombre}</b> automáticamente:</p>
      <p id="misionCodigo" class="mision-codigo">${m.codigo}</p>
      <p class="mb-5 text-sm text-ink"><b class="text-gold">+${r.acreditados} PTS</b> · ${textoCredito(r, puntos)}</p>
      <button id="misionOk" type="button" class="btn-fire flex min-h-12 w-full items-center justify-center rounded-xl px-4 text-sm">LISTO</button>`);
    $('misionOk').focus();
  } catch (err) {
    const msg = err instanceof ErrorZ ? err.message
      : (err && err.code) === 'unavailable' ? 'No hay conexión. Revisá tu internet e intentá de nuevo.' : 'No pudimos reclamar la misión ahora. Probá de nuevo en un momento.';
    if (!(err instanceof ErrorZ)) console.error('[Z18] No se pudo reclamar la misión:', err);
    misionView(m.nombre, `
      <p id="misionError" class="err mb-5 text-sm !mt-0" role="alert">${msg}</p>
      <button id="misionOk" type="button" class="btn-fire flex min-h-12 w-full items-center justify-center rounded-xl px-4 text-sm">ENTENDIDO</button>`);
    $('misionOk').focus();
    if (err instanceof ErrorZ && !err.tope) loadProfile();                            // p. ej. ya estaba reclamada desde otro dispositivo: se actualiza la lista
  } finally { reclamando = false; }
};

// Tarjeta de una recompensa: foto (o ícono) + costo + barra de progreso + botón Canjear (se habilita si alcanza el saldo)
const rewardCard = r => {
  const agotada = sinStock(redeemName(r));
  const ok = puntosZ >= r.cost, pct = Math.min(100, Math.round(puntosZ / r.cost * 100)), armado = canjeArmado === r.name;
  const visual = photo(rewardImg(r), nameHtml(r), '', 'aspect-[4/3]');
  return `
  <article class="menu-card flex flex-col overflow-hidden rounded-2xl">
    ${visual}
    <div class="flex flex-1 flex-col p-3">
      <h4 class="text-sm font-bold leading-snug text-ink">${nameHtml(r)}</h4>
      <p class="text-xs text-muted">Valor ${money(PRICE[r.menu || r.stock] || r.value)}</p>
      <p class="mt-1 font-display text-2xl leading-none text-gold">${r.cost} <span class="text-sm">Pts</span></p>
      <div class="mt-2 h-2 overflow-hidden rounded-full bg-hairline/40" role="progressbar" aria-label="Progreso para ${nameHtml(r)}" aria-valuenow="${Math.min(puntosZ, r.cost)}" aria-valuemin="0" aria-valuemax="${r.cost}"><div class="bar-fill h-full rounded-full bg-gold transition-[width]" data-w="${pct}"></div></div>
      <p class="mt-1 text-[11px] font-semibold ${ok ? 'text-gold' : 'text-muted'}">${ok ? '¡Ya podés canjearla!' : `Te faltan ${r.cost - puntosZ} Pts`}</p>
      <button type="button" data-redeem="${encodeURIComponent(r.name)}" ${ok && !agotada ? '' : 'disabled aria-disabled="true"'} class="btn-fire mt-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl text-xs disabled:cursor-not-allowed disabled:opacity-40">
        ${ico(armado ? 'circle-check' : 'gift')} ${agotada ? 'Agotado' : armado ? '¿Confirmar?' : 'Canjear'}
      </button>
    </div>
  </article>`;
};
// El ancho de las barras viaja en data-w y se aplica acá por CSSOM (el HTML ya no lleva estilos en línea)
const setBarras = root => root.querySelectorAll('[data-w]').forEach(el => { el.style.width = el.dataset.w + '%'; });
const renderRecompensas = () => {
  $('zRewards').innerHTML = RECOMPENSAS_Z.map(rewardCard).join(''); setBarras($('zRewards'));
  if (canjeArmado) { const b = $('zRewards').querySelector(`[data-redeem="${encodeURIComponent(canjeArmado)}"]`); if (b) b.focus({ preventScroll: true }); }
};

// Widget del saldo (con un "pop" cuando sube) + barra de puntos + catálogo.
// En el tope (1000) la barra cambia a «👑 TUS PUNTOS Z: 1000 / 1000 (MÁXIMO ALCANZADO)» y aparece el aviso de gastar los puntos.
const paintPuntosZ = animar => {
  programarAvisos();                                                                  // el saldo cambió: la campanita se entera
  const b = $('zBalance'), max = puntosZ >= TOPE_Z;
  b.textContent = String(puntosZ);
  $('zChip').textContent = String(puntosZ);
  if (animar) { b.classList.remove('z-pop'); void b.offsetWidth; b.classList.add('z-pop'); }
  if (max) $('zLabel').textContent = `👑 TUS PUNTOS Z: ${puntosZ} / ${TOPE_Z} (MÁXIMO ALCANZADO)`;
  else $('zLabel').innerHTML = `${ico('coins', 'text-gold')} Tus Puntos Z`;
  $('puntosZ').classList.toggle('z-max', max);
  $('zMaxMsg').hidden = !max;
  $('zMeterTxt').hidden = max; $('zMeterTxt').textContent = `${puntosZ} / ${TOPE_Z}`;
  $('zMeter').setAttribute('aria-valuenow', String(puntosZ));
  $('zMeter').setAttribute('aria-label', max ? $('zLabel').textContent : 'Tus Puntos Z');
  $('zMeterFill').dataset.w = String(Math.min(100, puntosZ / TOPE_Z * 100)); setBarras($('zMeter'));
  $('zHito').textContent = bono500Z ? `✓ Bono de +${BONO_HITO_Z} PTS cobrado por llegar a ${HITO_Z} Puntos Z acumulados.`
    : `Al acumular ${HITO_Z} Puntos Z ganás +${BONO_HITO_Z} PTS de bono (llevás ${Math.min(lifetimeZ, HITO_Z)}).`;
  renderRecompensas();
};

// ► Canje de códigos. Cada PASO corresponde a un paso del flujo descripto arriba.
async function validarCodigoZ(codigoIngresado, mision = null) {
  // `mision` = una misión SEMANAL (Rescate de Miércoles / Combo Completo) cuando el código se escribió en SU tarjeta; sin `mision` es el cuadro general
  // «¿Tenés un código de tu pedido?». Es el mismo circuito (una transacción que quema el código y suma los puntos); la misión semanal además
  // exige el prefijo correcto (Z18-M… / Z18-X…), deja marcada la semana en curso y no se puede repetir hasta el lunes.
  const say = mision ? (t, ok) => msgSemanal(mision, t, ok) : msgCodigoZ;           // dónde se muestran los mensajes
  const btn = mision ? null : $('zCodeBtn');
  // PASO 0 · Los puntos se guardan en la CUENTA del cliente (no en el celular): hace falta tener la sesión iniciada
  if (!user || !user.uid) return say('Volvé a iniciar sesión para canjear tu código.', false);
  if (mision && semEnCurso[mision.id]) return;                                          // ya se está verificando un código en esta misión

  // PASO 1 · Sanitización
  const codigoLimpio = String(codigoIngresado || '').trim().toUpperCase();
  if (!codigoLimpio) return say('Ingresá tu código.', false);
  // PASO 1b · Billetera llena: con 1000 Puntos Z no se canjea nada (el código queda sin usar para cuando haya lugar)
  if (puntosZ >= TOPE_Z) { say(MSG_TOPE, false); toast(MSG_TOPE, 6000); return; }
  if (MISIONES.some(m => m.codigo === codigoLimpio)) return say('Ese código se aplica solo, desde «Misiones Z18», cuando completás la misión.', false);
  // PASO 1c · Misiones SEMANALES: el PREFIJO del código dice a qué misión pertenece (Z18-M… = Rescate de Miércoles · Z18-X… = Combo Completo).
  //           Cada código solo se canjea en SU misión; el cuadro general no canjea códigos de misión. (Todo esto es local: no toca Firebase.)
  const duena = MISIONES_SEM.find(m => codigoLimpio.startsWith(m.prefijo));
  if (!mision && duena) return say(`Ese código es de «${duena.nombre}». Ingresalo en esa misión, en «Misiones Z18».`, false);
  if (mision && duena !== mision) return say(duena ? `Ese código es de «${duena.nombre}». Ingresalo en esa misión.`
    : `Este código no es de «${mision.nombre}»: los de esta misión empiezan con ${mision.prefijo}. Si es el código de tu pedido, ingresalo en «¿Tenés un código de tu pedido?».`, false);
  if (mision && semanalHecha(mision)) return say(`Ya canjeaste «${mision.nombre}» esta semana. Se renueva el lunes ${fechaCorta(lunesDe(semanaDe(Date.now()) + 1))}.`, false);
  if (!CODIGO_Z_RE.test(codigoLimpio)) return say('El código no existe', false);      // con ese formato no puede existir

  const uid = user.uid, nombre = user.name, email = user.email;
  if (mision) { semEnCurso[mision.id] = true; bloquearSem(mision, true); } else btn.disabled = true;
  say('Verificando tu código…', true);
  try {
    const f = await loadOrThrow();
    // PASO 2 · Consulta a Firestore: el documento del código y el del cliente
    const refCodigo = f.doc(f.db, 'codigos_puntos', codigoLimpio);
    const refCliente = f.doc(f.db, 'users', uid);

    // Los pasos 3 a 5 ocurren dentro de UNA transacción: se lee, se valida, se quema el código y se suman los puntos
    // en la misma operación atómica (así un código no se puede canjear dos veces ni quedar quemado sin dar los puntos).
    const { puntos, r, sem } = await Promise.race([
      f.runTransaction(f.db, async tx => {
        // Primero la billetera: si ya está en el tope se corta ACÁ y el código no se toca (queda sin usar)
        const cliente = await tx.get(refCliente);
        const dc = cliente.exists() ? cliente.data() : {};
        const w = leerBilletera(dc);
        if (w.points >= TOPE_Z) throw new ErrorZ(MSG_TOPE, true);
        // Misión semanal: si la cuenta ya la canjeó en la semana en curso (p. ej. desde otro celular), se corta ACÁ y el código no se toca
        const sem = semanaDe(Date.now());
        if (mision && semanaGuardada(dc[mision.campo]) >= sem)
          throw Object.assign(new ErrorZ(`Ya canjeaste «${mision.nombre}» esta semana. Se renueva el lunes ${fechaCorta(lunesDe(sem + 1))}.`), { yaHecha: true });
        const snapshot = await tx.get(refCodigo);
        // PASO 3 · Validación de existencia
        if (!snapshot.exists()) throw new ErrorZ('El código no existe');
        const datos = snapshot.data();
        // PASO 4 · Validación de uso
        if (datos.usado !== false) throw new ErrorZ('Este código ya fue utilizado');
        const puntos = datos.puntos;
        if (!Number.isInteger(puntos) || puntos <= 0) throw new ErrorZ('Este código no tiene puntos válidos. Escribinos por WhatsApp.');
        // PASO 5 · Quemado del código + acreditación de los puntos (misma operación). También queda quién lo canjeó y cuándo.
        //          sumarPuntos() aplica el tope de 1000, el bono de +30 al llegar a 500 acumulados y el estatus Leyenda.
        //          Misión semanal: en la misma escritura queda marcada la semana en curso (semMartes / semCombo): las reglas de Firestore lo exigen.
        const res = sumarPuntos(w, puntos);
        tx.update(refCodigo, { usado: true, fecha_canje: new Date().toISOString(), canjeado_por: uid });
        tx.set(refCliente, { ...camposBilletera(res), lastCode: codigoLimpio, nombre, email, ...(mision ? { [mision.campo]: sem } : {}) }, { merge: true });
        return { puntos, r: res, sem };
      }),
      new Promise((_, rej) => setTimeout(() => rej(new ErrorZ('Está tardando más de lo normal. Esperá unos segundos y revisá tu saldo antes de volver a intentar.')), 20000))
    ]);

    // PASO 6 · Acreditación e interfaz: actualizar el contador, avisar y limpiar el campo
    if (mision && (!user || user.uid !== uid)) return;                    // mientras se verificaba cerró sesión (o entró otra cuenta): los puntos ya quedaron en SU cuenta; acá no se pinta nada
    puntosZ = r.points; lifetimeZ = r.lifetime; bono500Z = r.bono500;
    if (r.esLeyenda) marcarLeyenda();                                     // 1.ª vez en 1000: esLeyenda = true (queda para siempre)
    if (mision) { misionesZ[mision.id] = { semana: sem }; semBorrador[mision.id] = ''; msgSemanal(mision, textoCredito(r, puntos), true); }   // la tarjeta pasa a «Completada esta semana»
    paintPuntosZ(true); paintMisiones();
    if (!mision) { $('zCode').value = ''; msgCodigoZ(textoCredito(r, puntos), true); }
    toast(r.bono ? `⭐ ¡Sumaste ${ptsTxt(r.acreditados)} + ${r.bono} de bono!` : `⭐ ¡Sumaste ${ptsTxt(r.acreditados)}!`);
  } catch (e) {
    if (mision && (!user || user.uid !== uid)) return;                    // otra sesión: el aviso no es para quien está mirando
    if (e instanceof ErrorZ) {
      say(e.message, false); if (e.tope) toast(e.message, 6000);
      if (/tardando/.test(e.message)) setTimeout(loadProfile, 5000);
      else if (e.yaHecha) loadProfile();                                  // ya estaba canjeada desde otro dispositivo: se actualiza la tarjeta
    } else {
      console.error('[Z18] No se pudo canjear el código:', e);
      const code = e && e.code;
      say(code === 'unavailable' ? 'No hay conexión. Revisá tu internet e intentá de nuevo.'
        : mision && code === 'permission-denied' ? 'No pudimos validar tu código. Revisá que la fecha y la hora de tu celular estén bien y probá de nuevo.'
        : 'No pudimos validar tu código ahora. Probá de nuevo en un momento.', false);
    }
  } finally { if (mision) { if (user && user.uid === uid) { delete semEnCurso[mision.id]; bloquearSem(mision, false); } } else btn.disabled = false; }
}
// Mientras se verifica un código de una misión semanal: el campo queda de solo lectura (conserva el foco) y el botón apagado
const bloquearSem = (m, on) => {
  const i = document.querySelector(`[data-sem-input="${m.id}"]`), b = document.querySelector(`[data-sem-btn="${m.id}"]`);
  if (i) i.readOnly = on; if (b) b.disabled = on;
};
// Misiones semanales: el código se escribe en la tarjeta de SU misión. La lista se repinta, por eso los eventos van delegados en document.
document.addEventListener('submit', e => {
  const f = e.target && e.target.closest && e.target.closest('[data-sem-form]');
  if (!f) return;
  e.preventDefault();
  const m = MISIONES_SEM.find(x => x.id === f.dataset.semForm), i = f.querySelector('[data-sem-input]');
  if (m && i) validarCodigoZ(i.value, m);
});
document.addEventListener('input', e => { const i = e.target && e.target.closest && e.target.closest('[data-sem-input]'); if (i) semBorrador[i.dataset.semInput] = i.value; });

// ► Canjear una recompensa: resta los puntos (transacción en Firestore) y suma el producto al carrito a $0
const canjearRecompensa = async name => {
  const r = RECOMPENSAS_Z.find(x => x.name === name);
  if (!r || !user || !user.uid || canjeando) return;
  if (sinStock(redeemName(r))) { toast(`${r.name} está agotado por ahora. No se descontaron puntos.`); return; }
  canjeando = true;
  const uid = user.uid;
  try {
    const f = await loadOrThrow();
    const ref = f.doc(f.db, 'users', uid);
    const saldo = await f.runTransaction(f.db, async tx => {
      const s = await tx.get(ref);
      const w = leerBilletera(s.exists() ? s.data() : {});
      if (w.points < r.cost) throw new ErrorZ(`Te faltan ${r.cost - w.points} Puntos Z para esta recompensa.`);
      // Solo se restan puntos: lifetimePoints, bono500 y esLeyenda NO se tocan (el estatus Leyenda se conserva para siempre).
      // (Cuenta que ya estaba en 1000 antes de este sistema y todavía no figura como Leyenda: queda registrada ahora.)
      tx.update(ref, { points: w.points - r.cost, ...(w.points >= TOPE_Z && !w.esLeyenda ? { esLeyenda: true } : {}) });
      return w.points - r.cost;
    });
    puntosZ = saldo;
    const rn = redeemName(r);
    cart[rn] = (cart[rn] || 0) + 1; renderCart();
    toast(`🎁 ¡Canjeaste ${r.name}! Ya está en tu carrito`);
  } catch (e) {
    if (e instanceof ErrorZ) { toast(e.message); loadProfile(); }
    else { console.error('[Z18] No se pudo canjear la recompensa:', e); toast('No se pudo canjear. Probá de nuevo.'); }
  } finally { canjeando = false; paintPuntosZ(); }
};

// Pinta las estrellas del menú, resalta la tarjeta de la favorita y actualiza la tarjeta del perfil
const paintFavorites = () => {
  document.querySelectorAll('[data-fav]').forEach(b => {
    const n = decodeURIComponent(b.dataset.fav), on = !!favoriteBurger && n === favoriteBurger;
    b.classList.toggle('is-fav', on);
    b.setAttribute('aria-pressed', String(on));
    b.title = on ? 'Es tu favorita (tocá para quitarla)' : 'Marcar como mi favorita';
    const c = b.closest('.menu-card'); if (c) c.classList.toggle('is-fav-card', on);
  });
  const it = FAV_ITEMS.find(x => x.n === favoriteBurger);
  $('favBox').innerHTML = it
    ? `<div class="flex items-center gap-3"><div class="w-24 shrink-0 overflow-hidden rounded-xl">${photo(it.im, it.n, '', 'aspect-[4/3]')}</div>
         <div class="min-w-0"><p class="text-lg font-bold leading-snug text-ink">${it.n}</p><p class="text-sm text-muted">${money(it.p)}</p></div></div>`
    : `<p class="text-sm text-muted">Todavía no elegiste una favorita. Tocá la ⭐ de cualquier hamburguesa del menú y aparece acá.</p>`;
};

// Un pedido del historial: fecha, resumen de productos y botón para volver a pedir lo mismo
const formatDate = ts => { try { return ts.toDate().toLocaleString('es-UY', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }); } catch (e) { return ''; } };
const STAR_PATH = 'M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9L12 2.6z';   // la misma estrella ⭐ del menú
const historyItem = o => {
  const fav = o.fav === true, fecha = formatDate(o.createdAt), oid = escHtml(o.id);          // nombres e ids vienen de la base: se escapan antes de entrar al HTML
  return `
  <div class="panel !p-3${fav ? ' pedido-fav' : ''}">
    <div class="flex items-start justify-between gap-2">
      <p class="text-xs text-muted">${fecha}</p>
      <div class="flex shrink-0 items-center gap-1"><b class="text-fire">${money(Number(o.total) || 0)}</b>
        <button type="button" data-fav-pedido="${oid}" aria-pressed="${fav}" aria-label="Pedido favorito${fecha ? ' del ' + fecha : ''}" title="${fav ? 'Es tu favorito (tocá para quitarlo)' : 'Marcar como favorito'}" class="fav-pedido"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${STAR_PATH}"/></svg></button></div>
    </div>
    <p class="mt-1 text-sm leading-snug text-ink">${(o.items || []).map(it => `${escHtml(it.q)}× ${escHtml(it.n)}`).join(', ')}</p>
    ${(det => (o.items || []).map(it => { const t = it ? conAclaraciones(it.n, it.q, det) : ''; return t ? `<p class="mt-1 text-xs leading-snug text-muted pedido-nota">${escHtml(it.n)}: ${escHtml(t)}</p>` : ''; }).join(''))(limpiarDetalles(o.det))}
    <button type="button" data-repeat="${oid}" class="btn-ghost mt-2 flex min-h-10 w-full items-center justify-center gap-2 rounded-lg text-xs">${ico('rotate-right')} Repetir pedido</button>
  </div>`;
};
// Orden: los pedidos favoritos (⭐) van fijados arriba y después el resto; dentro de cada grupo, del más nuevo al más viejo.
const ordenHistorial = () => {
  const ms = o => msDe(o.createdAt) || 0, porFecha = (a, b) => ms(b) - ms(a);
  return [...userOrders.filter(o => o.fav === true).sort(porFecha), ...userOrders.filter(o => o.fav !== true).sort(porFecha)];
};
// Se muestran los primeros `histVisibles` pedidos de ese orden (los favoritos y después los más nuevos); si quedan más, aparece «Ver más» con un contador.
// Las misiones siguen leyendo TODOS los pedidos que trae la cuenta (userOrders), no solo los que se ven acá.
const renderHistory = () => {
  programarAvisos();                                                                  // pedidos / favoritos cambiaron: la campanita se entera
  pintarSiempre();                                                                    // …y la tarjeta «Lo de siempre» del inicio
  const lista = ordenHistorial(), total = lista.length, n = Math.min(histVisibles, total);
  $('orderHistory').innerHTML = total ? lista.slice(0, n).map(historyItem).join('')
    : `<p class="py-4 text-center text-sm text-muted">Todavía no hiciste ningún pedido.</p>`;
  const quedan = total - n, texto = quedan > 0 ? `Mostrando ${n} de ${total} pedidos` : '';
  $('histMoreBox').hidden = quedan <= 0;
  if ($('histCount').textContent !== texto) $('histCount').textContent = texto;     // el lector de pantalla anuncia solo cuando cambia
};
// «Ver más»: suma HIST_PASO pedidos. El botón vive fuera de la lista, así que conserva el foco entre toques; cuando ya no quedan más desaparece y el foco pasa
// al primer pedido nuevo (para no perder el lugar con teclado o lector de pantalla).
const verMasPedidos = () => {
  const antes = Math.min(histVisibles, userOrders.length);
  histVisibles += HIST_PASO;
  renderHistory();
  if ($('histMoreBox').hidden) { const nuevo = $('orderHistory').children[antes]; if (nuevo) { nuevo.tabIndex = -1; nuevo.focus({ preventScroll: true }); } }
};

// ⭐ de un pedido del historial: lo marca (o lo desmarca) como favorito. Se guarda en el propio pedido (campo fav, en users/{uid}/orders/{id}), así que viaja con
// la cuenta a cualquier celular. Los favoritos quedan resaltados y fijados arriba del historial (ordenHistorial) y se cargan siempre, aunque ya no estén entre los
// últimos 10 pedidos (loadProfile). Se pueden fijar hasta MAX_FAV_PEDIDOS. Como la ⭐ del menú: se marca al instante y, si no se pudo guardar, vuelve atrás.
const favEnVuelo = new Map();                       // id del pedido → valor que se está guardando (mientras tanto, datos viejos que lleguen del servidor no lo pisan)
let favToqueMs = -1e9;                              // instante (performance.now) del último toque en una ⭐: al marcar, la tarjeta cambia de lugar y un 2.º toque casi instantáneo caería en OTRA tarjeta
const FAV_PAUSA_MS = 350;
const aplicarFavPedido = (id, val) => userOrders.forEach(o => { if (o.id === id) o.fav = val; });
const enfocarFavPedido = id => {                    // el repintado recrea los botones: el foco vuelve a la ⭐ del mismo pedido, y se la deja a la vista si el pedido cambió de lugar
  const b = [...document.querySelectorAll('[data-fav-pedido]')].find(x => x.dataset.favPedido === id);
  if (b) { b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); }
};
const toggleFavPedido = async id => {
  if (!user || !user.uid) return;
  const o = userOrders.find(x => x.id === id); if (!o) return;
  const uid = user.uid, prev = o.fav === true, next = !prev;
  if (next && userOrders.filter(x => x.fav === true).length >= MAX_FAV_PEDIDOS) { toast(`Podés fijar hasta ${MAX_FAV_PEDIDOS} pedidos favoritos. Quitá uno para sumar otro.`, 2600); return; }
  if (performance.now() - favToqueMs < FAV_PAUSA_MS) return;                // doble toque sin querer: se ignora (la tarjeta ya se movió de lugar)
  favToqueMs = performance.now();
  aplicarFavPedido(id, next); favEnVuelo.set(id, next); renderHistory(); enfocarFavPedido(id);
  try {
    const f = await loadOrThrow();
    await f.updateDoc(f.doc(f.db, 'users', uid, 'orders', id), { fav: next });
    if (user && user.uid === uid) toast(next ? '⭐ Pedido favorito: quedó fijado arriba' : 'Quitamos el pedido de tus favoritos');
  } catch (e) {
    console.error('[Z18] No se pudo guardar el pedido favorito:', e);
    if (user && user.uid === uid) {
      if (favEnVuelo.get(id) === next) { aplicarFavPedido(id, prev); renderHistory(); enfocarFavPedido(id); }
      toast('No se pudo guardar tu favorito. Probá de nuevo.');
    }
  } finally { if (favEnVuelo.get(id) === next) favEnVuelo.delete(id); }
};

const setPrefsMsg = (t, ok) => { const m = $('prefsMsg'); m.textContent = t; m.className = ok ? 'mt-2 text-center text-xs font-semibold text-gold' : 'err mt-2 text-center'; };
const paintProfile = () => {
  pintarPuntosCarrito();                             // el saldo cambió (entró, salió, canjeó un código): el carrito lo refleja
  paintPuntosZ(); paintFavorites(); renderHistory(); paintMisiones(); paintLeyenda();
  if (!prefsDirty) { $('payMethod').value = paymentMethod; $('kitchenNotes').value = kitchenNotes; }   // no pisa lo que el cliente está escribiendo
};

// Pedidos favoritos (⭐): los marcados con fav: true, vengan de cuando vengan (los últimos 10 pedidos ya no los incluirían si son viejos)
const cargarPedidosFav = async (f, uid) => (await f.getDocs(f.query(f.collection(f.db, 'users', uid, 'orders'), f.where('fav', '==', true), f.limit(20)))).docs.map(x => ({ id: x.id, ...x.data() }));
// Junta los últimos 10 pedidos con los favoritos (sin repetir), del más nuevo al más viejo. Un favorito que todavía se está guardando manda sobre lo que traiga el servidor.
const mezclarPedidos = (recientes, favs) => {
  const porId = new Map(); [...recientes, ...favs].forEach(o => { if (!porId.has(o.id)) porId.set(o.id, o); });
  return [...porId.values()].map(o => (favEnVuelo.has(o.id) ? { ...o, fav: favEnVuelo.get(o.id) } : o)).sort((a, b) => (msDe(b.createdAt) || 0) - (msDe(a.createdAt) || 0));
};
// Trae de Firestore el saldo de Puntos Z, la favorita, las preferencias, los últimos 10 pedidos del cliente y sus pedidos favoritos
const loadProfile = async () => {
  if (!user || !user.uid) return;
  const uid = user.uid;
  let f; try { f = await loadOrThrow(); } catch (e) { return; }         // sin conexión: el resto de la web sigue andando
  const pFavs = cargarPedidosFav(f, uid).catch(e => { console.error('[Z18] No se pudieron cargar tus pedidos favoritos:', e); return []; });   // en paralelo con lo demás
  let d = null, orders = null;
  try { const s = await f.getDoc(f.doc(f.db, 'users', uid)); d = s.exists() ? s.data() : {}; }
  catch (e) { console.error('[Z18] No se pudo cargar tu perfil:', e); }
  try {
    const q = f.query(f.collection(f.db, 'users', uid, 'orders'), f.orderBy('createdAt', 'desc'), f.limit(10));
    orders = (await f.getDocs(q)).docs.map(x => ({ id: x.id, ...x.data() }));
  } catch (e) { console.error('[Z18] No se pudo cargar tu historial:', e); }
  const favs = await pFavs;
  if (!user || user.uid !== uid) return;                                // mientras cargaba cerró sesión o entró otra cuenta
  if (d) {
    const w = leerBilletera(d);
    puntosZ = w.points; lifetimeZ = w.lifetime; bono500Z = w.bono500;
    misionesZ = leerMisiones(d);
    if ((w.esLeyenda || w.points >= TOPE_Z) && user && user.esLeyenda !== true) { user.esLeyenda = true; saveSession(); }   // el estatus viene del servidor y nunca se apaga
    if (w.points >= TOPE_Z && !w.esLeyenda) f.setDoc(f.doc(f.db, 'users', uid), { esLeyenda: true }, { merge: true }).catch(() => {});   // cuenta que ya estaba en el tope antes de este sistema
    favoriteBurger = FAV_ITEMS.some(x => x.n === d.favoriteBurger) ? d.favoriteBurger : '';
    paymentMethod = PAY_METHODS.includes(d.paymentMethod) ? d.paymentMethod : '';
    kitchenNotes = typeof d.kitchenNotes === 'string' ? d.kitchenNotes : '';
    if (paymentMethod && !pagoGuardado() && !pagoMetodo()) { elegirPago(paymentMethod); pintarPago(); }
    perfilListo = true;                                                 // ya hay saldo y misiones de verdad: los avisos personales se pueden armar
  }
  if (orders) userOrders = mezclarPedidos(orders, favs);
  paintProfile();
};

// Estrella de una hamburguesa: la marca como favorita (o la quita si ya lo era) y lo guarda en Firestore
const toggleFavorite = async name => {
  if (!user || !user.uid) { toast('Iniciá sesión para guardar tu favorita ⭐'); openAuth('login'); return; }
  const uid = user.uid, prev = favoriteBurger, next = prev === name ? '' : name;
  favoriteBurger = next; paintFavorites();                              // se marca al instante; si no se pudo guardar, vuelve atrás
  try {
    const f = await loadOrThrow();
    await f.setDoc(f.doc(f.db, 'users', uid), { favoriteBurger: next }, { merge: true });
    toast(next ? `⭐ ${next} es tu favorita` : 'Quitamos tu hamburguesa favorita');
  } catch (e) {
    console.error('[Z18] No se pudo guardar la favorita:', e);
    if (favoriteBurger === next) { favoriteBurger = prev; paintFavorites(); }
    toast('No se pudo guardar tu favorita. Probá de nuevo.');
  }
};

// Repetir pedido: vuelve a meter esos mismos productos en el carrito y lo abre.
// Un ítem canjeado se repite al precio normal del producto equivalente del menú; las pizzetas canjeadas no tienen equivalente y se omiten.
// itemsParaRepetir: qué productos del menú vuelve a pedir un pedido viejo → { items: [[nombre, cantidad]], omitidos } (omitidos = canjes sin equivalente en el menú).
const itemsParaRepetir = o => {
  const items = []; let omitidos = 0;
  (Array.isArray(o.items) ? o.items : []).forEach(it => {
    if (!it || typeof it !== 'object') return;                                // un renglón dañado (null, un número…) se ignora: no rompe la web
    const raw = String(it.n), canje = REWARD_SUFFIX.test(raw), nombre = raw.replace(REWARD_SUFFIX, '');
    const rew = canje ? RECOMPENSAS_Z.find(r => r.name === nombre) : null;   // por nombre: vale aunque el costo en puntos haya cambiado desde ese pedido
    const base = rew ? (rew.menu || '') : nombre;
    const q = Math.min(Math.floor(it.q) || 0, 99);
    if (!base || !Object.prototype.hasOwnProperty.call(PRICE, base) || q < 1) { if (canje) omitidos++; return; }   // un producto que ya no está en el menú se omite
    items.push([base, q]);
  });
  return { items, omitidos };
};
// Las aclaraciones de ese pedido, para las unidades que de verdad se suman. Si la bebida o un gusto hoy están agotados, se sacan y se avisa.
const BEBIDA_ES = [[/smith/i, 'Smith44 (473 ml)'], [/1[,.]5/, 'Coca-Cola 1.5 L'], [/600/, 'Coca-Cola 600 ml']];
const anotacionesDe = (o, items) => {
  const libres = new Map(), sumar = new Map(), det = [], agotado = new Set();
  items.forEach(([n, q]) => { libres.set(n, (libres.get(n) || 0) + q); sumar.set(n, (sumar.get(n) || 0) + q); });
  limpiarDetalles(o.det).forEach(d => {
    if (!(libres.get(d.base) > 0)) {                                    // ese producto no se suma: sus extras tampoco
      d.extras.forEach(x => { if (sumar.has(x)) sumar.set(x, sumar.get(x) - 1); });
      return;
    }
    libres.set(d.base, libres.get(d.base) - 1);
    const prod = d.bebida && d.bebida !== 'Zero' && (BEBIDA_ES.find(([re]) => re.test(d.bebida)) || [])[1];
    if (prod && sinStock(prod)) { agotado.add(d.bebida); d.bebida = ''; }
    const sin = d.incluye.filter(g => GUSTO_PREFIJO + g in PRICE && sinStock(GUSTO_PREFIJO + g));
    if (sin.length) { d.incluye = d.incluye.filter(g => !sin.includes(g)); d.faltan = Math.min(3, d.faltan + sin.length); sin.forEach(g => agotado.add(g)); }
    det.push(d);
  });
  return { det, items: [...sumar].filter(([, q]) => q > 0), agotado: [...agotado] };
};
// «2× Coca-Cola 600 ml (1 Zero)»: qué aclaraciones tenía cada producto de un pedido guardado
const conAclaraciones = (n, q, det) => detallesDe(n, det).filter(d => d.texto).map(d => (d.q < q ? `${d.q} ` : '') + d.texto).join('; ');
const repetirPedido = o => {
  const rep = itemsParaRepetir(o), omitidos = rep.omitidos;
  const items = rep.items.filter(([n]) => !sinStock(n)), faltan = rep.items.filter(([n]) => sinStock(n)).map(([n]) => n);
  if (!items.length && faltan.length) { toast(`Agotado por ahora: ${faltan.join(', ')}`, 4000); return; }
  if (!items.length) { toast(omitidos ? 'Ese pedido solo tenía canjes de Puntos Z. Canjeá de nuevo en Mi cuenta.' : 'Esos productos ya no están en el menú'); return; }
  const an = anotacionesDe(o, items), sinEso = [...faltan, ...an.agotado];
  an.items.forEach(([base, q]) => { cart[base] = (cart[base] || 0) + q; });
  detalles.push(...an.det);                                             // antes de dibujar: ajustarDetalles() las compara con el carrito
  renderCart(); closeAuth(); setCart(true);
  toast(sinEso.length ? `Sumamos el pedido sin lo agotado: ${sinEso.join(', ')}` : omitidos ? 'Sumamos ese pedido (sin los canjes de Puntos Z)' : 'Sumamos ese pedido a tu carrito', sinEso.length ? 4000 : 1800);
};
const repeatOrder = id => {
  const o = userOrders.find(x => x.id === id);
  if (o) repetirPedido(o);
};

/* ══════════════════════════════ LO DE SIEMPRE · pedir de nuevo con un toque ══════════════════════════════
   La tarjeta «Lo de siempre» (index.html, #siempre, arriba del menú) vuelve a armar el pedido anterior del cliente. De dónde sale ese pedido:
     · con sesión: su pedido favorito (⭐ del historial) o, si no marcó ninguno, el más reciente (ordenHistorial()[0], los últimos 10 que trae la cuenta);
     · sin sesión (o con la cuenta todavía sin pedidos): el último que mandó desde ESTE celular (localStorage `z18_ultimo`, lo guarda goToWhatsApp; se borra al cerrar sesión).
   Solo se vuelve a pedir lo que sigue en el menú y a los precios de hoy (itemsParaRepetir): lo que ya no existe se omite. Si no queda nada, la tarjeta no aparece.
   Tocar «Pedir de nuevo» hace lo mismo que «Repetir pedido» del historial: suma esos productos al carrito y lo abre; el pedido se confirma y se manda como siempre. */
const ULTIMO_KEY = 'z18_ultimo';
const guardarUltimo = snap => {
  try { localStorage.setItem(ULTIMO_KEY, JSON.stringify({ items: snap.items.map(({ n, q }) => ({ n, q })), det: snap.det || [], total: snap.total, ts: Date.now() })); } catch (e) {}
  pintarSiempre();
};
const limpiarUltimo = () => { try { localStorage.removeItem(ULTIMO_KEY); } catch (e) {} };
const leerUltimo = () => { try { const u = JSON.parse(localStorage.getItem(ULTIMO_KEY)); return u && Array.isArray(u.items) ? u : null; } catch (e) { return null; } };
const pedidoDeSiempre = () => {
  const o = (user && user.uid ? ordenHistorial()[0] : null) || leerUltimo();
  if (!o) return null;
  const { items } = itemsParaRepetir(o);
  return items.length ? { o, items, total: items.reduce((t, [n, q]) => t + PRICE[n] * q, 0) } : null;
};
const pintarSiempre = () => {
  const p = pedidoDeSiempre();
  $('siempre').hidden = !p;
  if (!p) return;
  const det = limpiarDetalles(p.o.det), txt = p.items.slice(0, 3).map(([n, q]) => { const t = conAclaraciones(n, q, det); return `${q}× ${n}${t ? ` (${t})` : ''}`; }).join(', ');
  $('siempreResumen').textContent = p.items.length > 3 ? `${txt} y ${p.items.length - 3} más` : txt;
  $('siempreTotal').textContent = money(p.total);
  const f = $('siempreFoto'); if (f.dataset.de !== p.items[0][0]) { f.dataset.de = p.items[0][0]; f.innerHTML = mini(p.items[0][0]); }
  $('siempreTitulo').textContent = p.o.fav === true ? 'Tu pedido favorito' : 'Lo de siempre';
};
$('siempreBtn').onclick = () => { const p = pedidoDeSiempre(); if (p) { vibrate(); repetirPedido(p.o); } };

/* ══════════════════════════════ AVISOS · LA CAMPANITA 🔔 ════════════════════════════════════════════════
   La campanita de la barra superior cuenta los avisos SIN LEER y abre un panel lateral (como el del carrito) con la lista.
   Los avisos no vienen de ningún servidor: se ARMAN solos, cada vez, mirando el estado de la cuenta (Puntos Z, misiones, pedido favorito) y el día
   (hora de Montevideo). Cada regla de AVISOS_REGLAS recibe ese estado (`c`) y devuelve nada, un aviso o varios:
        { id, orden, icono, etiqueta, titulo, texto, accion? }
     · id        identifica ESA aparición del aviso. Lo leído y lo borrado se recuerda por id: `miercoles:${semana}:${día}` es uno nuevo por día y
                 `fav:${pedido}:${semana}` uno nuevo por semana (el de la semana pasada ya no suma al contador; el de esta sí aparece).
     · orden     prioridad en la lista (menor = más arriba)
     · icono     nombre del ícono del sprite (icons.json) · etiqueta: rótulo chico sobre el título
     · accion    { tipo, texto, dato? } → botón del aviso; `tipo` es una clave de AVISO_ACCIONES
   ➕ Para sumar un aviso nuevo (una promo, un evento…): UNA entrada más en AVISOS_REGLAS. El contador, el panel y lo de leído / borrado ya andan solos.
   💾 Lo leído y lo borrado se guarda en ESTE dispositivo (localStorage `z18_avisos_<uid>`; sin sesión, `z18_avisos_anon`): una clave por cuenta, para no mezclarlas.
   🎨 Los colores de la campanita son variables CSS (--campana-*, en styles.css): un evento (Navidad…) las redefine en html[data-evento="…"]. */
const AVISOS_MAX_MARCAS = 300;                                         // cuántas marcas (leídas / borradas) se recuerdan por cuenta; si hay más, se olvidan las más viejas
const unirLista = (a, y = 'y') => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} ${y} ${a[a.length - 1]}`);   // ['A', 'B', 'C'] → «A, B y C»
const ptsLargo = etiqueta => String(etiqueta).replace(/PTS/i, 'Puntos Z');                 // '+10 PTS' → '+10 Puntos Z'
const mision = id => MISIONES.find(m => m.id === id);
const resumenPedido = (o, max = 3) => {                                // «2× Z18 Original, 1× Papas fritas y 1 más»
  const it = normalizarPedido(o).items.filter(x => x.q > 0), txt = it.slice(0, max).map(x => `${x.q}× ${x.n}`).join(', ');
  return it.length > max ? `${txt} y ${it.length - max} más` : txt;
};

// Estado que miran las reglas. Los avisos personales esperan a que lleguen los datos de la cuenta (`listo`): con los de fábrica (0 puntos, sin misiones)
// saldrían avisos falsos que después desaparecerían.
const armarContextoAvisos = ahora => {
  const cuenta = !!(user && user.uid);
  const c = { ahora, sem: semanaDe(ahora), dia: diaDeSemana(ahora), cuenta, listo: !cuenta || perfilListo, puntos: puntosZ, auto: [], favorito: null };
  if (cuenta && c.listo) {
    c.auto = MISIONES_AUTO.map(m => ({ m, e: estadoMision(m) }));
    const f = ordenHistorial()[0]; c.favorito = f && f.fav === true ? f : null;          // el favorito más nuevo (ordenHistorial deja los ⭐ arriba)
  }
  return c;
};

const AVISOS_REGLAS = [
  // 0 · Avisos del local, cargados desde el panel (Actualización 4)
  () => ((window.Z18Stock && window.Z18Stock.avisos()) || []).map(x => ({ id: 'panel:' + x.id, orden: 5, icono: 'bolt', etiqueta: 'Aviso', titulo: x.titulo, texto: x.texto || '' })),

  // 1 · Una misión de «1 vez por cuenta» ya se cumplió y falta reclamarla
  c => c.auto.filter(x => x.e.estado === 'lista').map(({ m }) => ({
    id: `lista:${m.id}`, orden: 10, icono: 'trophy', etiqueta: 'Misión cumplida', titulo: `¡Completaste ${m.nombre}!`,
    texto: `Reclamá tus +${m.puntos} Puntos Z en Mi cuenta.`, accion: { tipo: 'misiones', texto: 'Reclamar' } })),

  // 2 · Rescate de Miércoles: miércoles y jueves (con sesión, mientras no la haya cobrado esta semana). Lunes y martes el local está cerrado.
  c => {
    if ((c.dia !== DIA.mie && c.dia !== DIA.jue) || diaCerrado(c.ahora)) return null;
    const m = mision('rescateMiercoles'); if (!m) return null;
    if (c.cuenta && (!c.listo || semanalHecha(m))) return null;
    const miercoles = c.dia === DIA.mie && !diaCerrado(c.ahora + DIA_MS), pts = ptsLargo(m.etiqueta);      // si mañana está cerrado, hoy es la última chance
    return {
      id: `miercoles:${c.sem}:${c.dia}`, orden: 20, icono: m.icono, etiqueta: 'Misión del día',
      titulo: miercoles ? `¡Hoy es Miércoles de ${m.etiqueta}!` : 'Último día de Rescate de Miércoles',
      texto: c.cuenta
        ? (miercoles ? `Hacé tu pedido hoy o mañana y ganá ${pts}. Pedí tu código por WhatsApp.` : `Hoy es la última chance de la semana: hacé tu pedido y ganá ${pts}. Pedí tu código por WhatsApp.`)
        : (miercoles ? `Iniciá sesión y hacé tu pedido hoy o mañana para ganar ${pts}.` : `Iniciá sesión y hacé tu pedido hoy para ganar ${pts}.`),
      accion: c.cuenta ? { tipo: 'misiones', texto: 'Ver misión' } : { tipo: 'login', texto: 'Iniciar sesión' } };
  },

  // 3 · Puntos Z: máximo, recompensas que ya alcanzan, cuánto falta para la primera, cómo empezar (o, sin cuenta, crear una)
  c => {
    if (!c.cuenta) return { id: 'puntos:anon', orden: 70, icono: 'coins', etiqueta: 'Puntos Z', titulo: 'Creá tu cuenta y sumá Puntos Z',
      texto: `Cada $${PESOS_POR_PUNTO_Z} de compra = 1 Punto Z. Después los canjeás por bebidas, papas, pizzetas y hamburguesas.`, accion: { tipo: 'registro', texto: 'Crear cuenta' } };
    if (!c.listo) return null;
    const p = c.puntos, alcanzan = RECOMPENSAS_Z.filter(r => r.cost <= p).length, min = Math.min(...RECOMPENSAS_Z.map(r => r.cost));
    if (p >= TOPE_Z) return { id: 'puntos:tope', orden: 30, icono: 'crown', etiqueta: 'Puntos Z', titulo: '¡Llegaste al máximo de Puntos Z!',
      texto: `Tenés ${ptsTxt(p)} y no se pueden acumular más. Canjeá una recompensa en Mi cuenta.`, accion: { tipo: 'recompensas', texto: 'Ver recompensas' } };
    if (alcanzan) return { id: `puntos:canje:${alcanzan}`, orden: 30, icono: 'gift', etiqueta: 'Puntos Z',
      titulo: alcanzan === 1 ? '¡Ya podés canjear una recompensa!' : `¡Ya podés canjear ${alcanzan} recompensas!`,
      texto: `Tenés ${ptsTxt(p)}. Elegí la tuya en Mi cuenta.`, accion: { tipo: 'recompensas', texto: 'Ver recompensas' } };
    if (p > 0) return { id: 'puntos:faltan', orden: 70, icono: 'coins', etiqueta: 'Puntos Z', titulo: `Te faltan ${ptsTxt(min - p)} para tu primera recompensa`,
      texto: `Tenés ${ptsTxt(p)}. Con ${min} ya podés canjear ${unirLista(RECOMPENSAS_Z.filter(r => r.cost === min).map(r => r.name), 'o')}.`, accion: { tipo: 'puntos', texto: 'Ver mis puntos' } };
    return { id: 'puntos:cero', orden: 70, icono: 'coins', etiqueta: 'Puntos Z', titulo: 'Empezá a sumar Puntos Z',
      texto: `Cada $${PESOS_POR_PUNTO_Z} de compra = 1 Punto Z. Al hacer tu pedido, pedí tu código por WhatsApp y canjealo en Mi cuenta.`, accion: { tipo: 'puntos', texto: 'Ver mis puntos' } };
  },

  // 4 · Pedido favorito (⭐ del historial): recordatorio semanal para repetirlo con un toque
  c => {
    if (!c.favorito) return null;
    const r = resumenPedido(c.favorito);
    return { id: `fav:${c.favorito.id}:${c.sem}`, orden: 40, icono: 'star', etiqueta: 'Tu favorito', titulo: 'Tu pedido favorito te espera',
      texto: r ? `${r}. Repetilo con un toque.` : 'Repetilo con un toque.', accion: { tipo: 'repetir', texto: 'Repetir pedido', dato: c.favorito.id } };
  },

  // 5 · Lunes: las misiones semanales se renovaron
  c => {
    if (!c.cuenta || !c.listo || c.dia !== DIA.lun) return null;
    const pend = MISIONES_SEM.filter(m => !semanalHecha(m)); if (!pend.length) return null;
    return { id: `semana:${c.sem}`, orden: 50, icono: 'bolt', etiqueta: 'Nueva semana', titulo: '¡Nueva semana, nuevas misiones!',
      texto: `Se renovaron ${unirLista(pend.map(m => `${m.nombre} (${m.etiqueta})`))}. Pedí por WhatsApp y reclamá tu código.`, accion: { tipo: 'misiones', texto: 'Ver misiones' } };
  },

  // 6 · Combo Completo: de viernes a domingo, si todavía no la cobró esta semana
  c => {
    if (!c.cuenta || !c.listo || c.dia < DIA.vie) return null;
    const m = mision('comboCompleto'); if (!m || semanalHecha(m)) return null;
    return { id: `combo:${c.sem}`, orden: 55, icono: m.icono, etiqueta: 'Misión semanal', titulo: `Esta semana: ${m.nombre}`,
      texto: `${m.req} Ganás ${ptsLargo(m.etiqueta)}.`, accion: { tipo: 'misiones', texto: 'Ver misión' } };
  },

  // 7 · Misiones de «1 vez por cuenta» que todavía no se cumplen
  c => c.auto.filter(x => x.e.estado === 'pend').map(({ m }) => ({
    id: `mision:${m.id}`, orden: 60, icono: m.icono, etiqueta: 'Misión', titulo: m.nombre, texto: `${m.req} Ganás +${m.puntos} Puntos Z.`, accion: { tipo: 'misiones', texto: 'Ver misión' } }))
];

// Lo leído y lo borrado: { leidas: { id: instante }, borradas: { id: instante } } por cuenta. Objetos sin prototipo: un id raro nunca pisa nada del lenguaje.
let avisosMem = {};                                                    // copia en memoria (si el navegador no deja usar localStorage, p. ej. en modo privado, igual se recuerda mientras la página siga abierta)
const sinProto = o => Object.assign(Object.create(null), o);
const avisosClave = () => 'z18_avisos_' + (user && user.uid ? user.uid : 'anon');
const marcasValidas = o => sinProto(Object.fromEntries(Object.entries(o && typeof o === 'object' && !Array.isArray(o) ? o : {}).filter(([k, v]) => k.length <= 160 && Number.isFinite(v))));
const avisosMarcas = () => {
  const k = avisosClave();
  if (!avisosMem[k]) {
    let raw = null; try { raw = JSON.parse(localStorage.getItem(k)); } catch (e) {}
    avisosMem[k] = { leidas: marcasValidas(raw && raw.leidas), borradas: marcasValidas(raw && raw.borradas) };
  }
  return avisosMem[k];
};
const guardarMarcas = () => {
  const m = avisosMarcas();
  ['leidas', 'borradas'].forEach(t => {                                // demasiadas: se olvidan las más viejas
    const e = Object.entries(m[t]); if (e.length > AVISOS_MAX_MARCAS) m[t] = sinProto(Object.fromEntries(e.sort((a, b) => b[1] - a[1]).slice(0, AVISOS_MAX_MARCAS)));
  });
  try { localStorage.setItem(avisosClave(), JSON.stringify({ v: 1, leidas: m.leidas, borradas: m.borradas })); } catch (e) {}
};

// Corre todas las reglas (una que falle no apaga la campanita), descarta lo borrado y marca lo leído
const calcularAvisos = ahora => {
  const c = armarContextoAvisos(ahora), m = avisosMarcas(), vistos = new Set(), out = [];
  AVISOS_REGLAS.forEach(regla => {
    let r = null; try { r = regla(c); } catch (e) { console.error('[Z18] Una regla de avisos falló:', e); }
    [].concat(r || []).forEach(a => {
      if (!a || !a.id || vistos.has(a.id) || m.borradas[a.id]) return;
      vistos.add(a.id); out.push({ ...a, leido: !!m.leidas[a.id] });
    });
  });
  return out.sort((a, b) => (a.orden || 99) - (b.orden || 99));
};

let avisos = [], avisosPend = false, avisosSinLeer = null, avisosTimer = null;
const sinLeer = () => avisos.filter(a => !a.leido).length;
const avisosAbiertos = () => !$('avisos').inert;

// Botón de la barra: contador (9+ si son más), borde de color mientras haya algo nuevo y un «campanazo» cuando llega un aviso nuevo
const pintarCampanita = () => {
  const n = sinLeer(), btn = $('bellBtn'), badge = $('bellBadge');
  badge.textContent = n > 9 ? '9+' : String(n); badge.hidden = n === 0;
  btn.classList.toggle('tiene-avisos', n > 0);
  btn.setAttribute('aria-label', n ? `Avisos, ${n} sin leer` : 'Avisos');
  if (avisosSinLeer !== null && n > avisosSinLeer && !avisosAbiertos()) { btn.classList.remove('campana-ring'); void btn.offsetWidth; btn.classList.add('campana-ring'); }
  avisosSinLeer = n;
};

// Un aviso del panel. Todo lo que no es nuestro se escapa. Sin leer: el cuerpo es un botón (tocarlo lo marca leído); leído: texto quieto.
const avisoItem = a => {
  const sin = !a.leido, ac = a.accion, id = escHtml(a.id);
  const cuerpo = `<span class="aviso-tag">${escHtml(a.etiqueta || '')}</span><span class="aviso-titulo">${escHtml(a.titulo)}</span><span class="aviso-texto">${escHtml(a.texto)}</span>`;
  return `
  <li class="aviso${sin ? ' aviso-nuevo' : ''}" data-aviso="${id}">
    <span class="aviso-ico" aria-hidden="true">${ico(a.icono || 'bell')}</span>
    <div class="min-w-0 flex-1">
      ${sin ? `<button type="button" class="aviso-cuerpo" data-aviso-leer="${id}"><span class="sr-only">Sin leer. </span>${cuerpo}</button>` : `<div class="aviso-cuerpo">${cuerpo}</div>`}
      ${ac ? `<button type="button" class="btn-fire aviso-accion" data-aviso-accion="${escHtml(ac.tipo)}" data-aviso-id="${id}"${ac.dato ? ` data-aviso-dato="${escHtml(ac.dato)}"` : ''}>${escHtml(ac.texto)}</button>` : ''}
    </div>
  </li>`;
};
const renderAvisos = () => {
  const n = sinLeer(), hay = avisos.length > 0, cargando = !!(user && user.uid) && !perfilListo;
  $('avisosResumen').textContent = cargando ? 'Cargando tu cuenta…' : n ? `${n} sin leer` : hay ? 'Estás al día' : 'Sin avisos por ahora';
  $('avisosLeerTodo').disabled = n === 0; $('avisosLimpiar').disabled = !hay;
  $('avisosLista').innerHTML = hay ? avisos.map(avisoItem).join('') : `
    <li class="aviso-vacio">${ico('check-double', 'text-3xl text-gold')}
      <p class="mt-3 font-display text-2xl tracking-wide">${cargando ? 'Cargando tus avisos…' : 'Estás al día'}</p>
      <p class="mt-1 text-xs leading-relaxed text-muted">${cargando ? 'Un segundo, estamos trayendo los datos de tu cuenta.' : 'No hay avisos por ahora. Cuando haya misiones, Puntos Z o novedades de tu pedido favorito, aparecen acá.'}</p>
    </li>`;
  if (avisosAbiertos() && document.activeElement === document.body) $('avisosClose').focus();   // el repintado se llevó el botón que tenía el foco
};

// Recalcula todo (y, si el panel está abierto, lo repinta). `programarAvisos` junta varios pedidos seguidos en uno solo: se llama desde los pintores de
// Puntos Z, misiones, historial y cuenta, así que la campanita nunca queda desactualizada, venga el cambio de donde venga.
const refrescarAvisos = () => {
  const ahora = Date.now();
  try { avisos = calcularAvisos(ahora); } catch (e) { console.error('[Z18] No se pudieron armar los avisos:', e); avisos = []; }
  pintarCampanita();
  if (avisosAbiertos()) renderAvisos();
  clearTimeout(avisosTimer);                                           // a la medianoche de Montevideo cambia el día (el aviso del miércoles pasa al del jueves, etc.)
  avisosTimer = alCabo(programarAvisos, medianoche(ahora) + DIA_MS - ahora);
};
const programarAvisos = () => { if (avisosPend) return; avisosPend = true; queueMicrotask(() => { avisosPend = false; refrescarAvisos(); }); };
document.addEventListener('visibilitychange', () => { if (!document.hidden) programarAvisos(); });   // al volver a la pestaña (o despertar el celular) puede haber cambiado el día

// Marcar: `leidas` (baja el contador) o `borradas` (sale de la lista). Es por id: la próxima aparición (otro día, otra semana) vuelve a ser nueva.
const marcarAvisos = (tipo, ids) => { const m = avisosMarcas(), t = Date.now(); ids.forEach(id => { m[tipo][id] = t; }); guardarMarcas(); refrescarAvisos(); };

// Abrir / cerrar el panel: igual que el carrito (el resto de la página queda inerte mientras está abierto)
const abrirAvisos = () => {
  if (avisosAbiertos()) return;
  refrescarAvisos();
  $('avisos').classList.remove('translate-x-full'); $('avisos').inert = false; $('avisosOverlay').classList.remove('hidden');
  $('bellBtn').setAttribute('aria-expanded', 'true');
  lock(true); document.body.style.overflow = 'hidden';
  renderAvisos(); $('avisosClose').focus();
};
const cerrarAvisos = () => {
  if (!avisosAbiertos()) return;
  $('avisos').classList.add('translate-x-full'); $('avisos').inert = true; $('avisosOverlay').classList.add('hidden');
  $('bellBtn').setAttribute('aria-expanded', 'false');
  lock(false); document.body.style.overflow = '';
  $('bellBtn').focus();
};

// Botón de un aviso: lleva a la parte de la web que corresponde. `dato` viaja en data-aviso-dato (ej. el id del pedido a repetir).
// Pestañas de «Mi cuenta» (Puntos · Premios · Pedidos · Ajustes): se ve una a la vez
const verCuentaTab = t => {
  document.querySelectorAll('.cta-tabs [data-cuenta-tab]').forEach(b => { const si = b.dataset.cuentaTab === t; b.setAttribute('aria-pressed', String(si)); b.classList.toggle('btn-fire', si); });
  document.querySelectorAll('#auth [data-tab]').forEach(p => { p.hidden = p.dataset.tab !== t; });
};
$('auth').addEventListener('click', e => {
  const b = e.target.closest('[data-cuenta-tab]'); if (!b) return;
  verCuentaTab(b.dataset.cuentaTab);
  const panel = $('auth'), barra = panel.querySelector('.cta-tabs'), arriba = panel.querySelector('.safe-auth-top').offsetHeight;
  barra.style.position = 'static';                                          // para medir dónde va la barra sin estar «pegada»
  const tope = Math.max(0, barra.getBoundingClientRect().top - panel.getBoundingClientRect().top + panel.scrollTop - arriba);
  barra.style.position = '';
  if (panel.scrollTop > tope) panel.scrollTop = tope;               // si ya habías bajado, la pestaña nueva empieza desde arriba
});
const irACuenta = seccion => {                                         // abre «Mi cuenta» y baja hasta esa parte
  openAuth('account');
  const destino = $(seccion); if (destino) verCuentaTab(destino.closest('[data-tab]').dataset.tab);
  requestAnimationFrame(() => { const el = $(seccion); if (el) el.scrollIntoView({ block: 'start' }); });
};
const AVISO_ACCIONES = {
  login:       () => openAuth('login'),
  registro:    () => openAuth('register'),
  misiones:    () => irACuenta('misionesZ'),
  puntos:      () => irACuenta('puntosZ'),
  recompensas: () => irACuenta('zRewardsBox'),
  repetir:     id => repeatOrder(id)                                   // suma el pedido al carrito y lo abre (cierra «Mi cuenta» si estaba abierta)
};
const ejecutarAviso = btn => {
  const { avisoAccion: tipo, avisoId: id, avisoDato: dato } = btn.dataset;
  marcarAvisos('leidas', [id]);                                        // tocar el botón de un aviso también lo da por leído
  cerrarAvisos();
  if (Object.prototype.hasOwnProperty.call(AVISO_ACCIONES, tipo)) AVISO_ACCIONES[tipo](dato);
};
const leerAviso = id => {
  marcarAvisos('leidas', [id]);
  const li = [...document.querySelectorAll('#avisosLista [data-aviso]')].find(x => x.dataset.aviso === id);
  const f = (li && li.querySelector('[data-aviso-accion]')) || document.querySelector('#avisosLista [data-aviso-leer]') || $('avisosClose');   // el botón que se tocó ya no existe: el foco sigue en el mismo aviso o pasa al próximo sin leer
  f.focus({ preventScroll: true });
};

$('bellBtn').onclick = abrirAvisos;
$('avisosClose').onclick = $('avisosOverlay').onclick = cerrarAvisos;
$('avisosLeerTodo').onclick = () => {
  vibrate(); marcarAvisos('leidas', avisos.map(a => a.id));
  ($('avisosLimpiar').disabled ? $('avisosClose') : $('avisosLimpiar')).focus();                  // el botón que se apagó no puede quedarse con el foco
};
$('avisosLimpiar').onclick = () => { vibrate(); marcarAvisos('borradas', avisos.map(a => a.id)); $('avisosClose').focus(); };
$('avisosLista').addEventListener('click', e => {
  const ac = e.target.closest('[data-aviso-accion]');
  if (ac) { vibrate(); ejecutarAviso(ac); return; }
  const le = e.target.closest('[data-aviso-leer]');
  if (le) { vibrate(); leerAviso(le.dataset.avisoLeer); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && avisosAbiertos()) cerrarAvisos(); });

document.addEventListener('click', e => {
  const mb = e.target.closest('[data-mision]');                           // CANJEAR en una misión → modal de confirmación
  if (mb) { vibrate(); abrirMision(mb.dataset.mision); return; }
  const rd = e.target.closest('[data-red]');                              // Embajador: al abrir cada red queda marcada (el enlace sigue su camino)
  if (rd) { marcarRed(rd.dataset.red); return; }
  if (e.target.closest('#misionYes')) { vibrate(); confirmarMision(); return; }
  if (e.target.closest('#misionNo, #misionOk') || e.target === $('misionOverlay')) { if (!reclamando) cerrarMision(); return; }
  const sb = e.target.closest('[data-fav]');
  if (sb) { vibrate(); toggleFavorite(decodeURIComponent(sb.dataset.fav)); return; }
  const rb = e.target.closest('[data-redeem]');
  if (rb) {
    if (rb.disabled || canjeando) return;
    vibrate();
    const name = decodeURIComponent(rb.dataset.redeem);
    clearTimeout(canjeTimer);
    if (canjeArmado !== name) {                                         // 1ª pulsación: pide confirmación (se cancela sola a los 4 s)
      canjeArmado = name; renderRecompensas();
      canjeTimer = setTimeout(() => { canjeArmado = null; renderRecompensas(); }, 4000);
    } else { canjeArmado = null; canjearRecompensa(name); }             // 2ª pulsación: canjea
    return;
  }
  if (e.target.closest('#histMore')) { vibrate(); verMasPedidos(); return; }
  const fp = e.target.closest('[data-fav-pedido]');
  if (fp) { vibrate(); toggleFavPedido(fp.dataset.favPedido); return; }
  const hb = e.target.closest('[data-repeat]');
  if (hb) repeatOrder(hb.dataset.repeat);
});
$('zCodeForm').addEventListener('submit', e => { e.preventDefault(); validarCodigoZ($('zCode').value); });

// Guardar Cambios: método de pago preferido + notas habituales de cocina
['input', 'change'].forEach(ev => ['payMethod', 'kitchenNotes'].forEach(id => $(id).addEventListener(ev, () => { prefsDirty = true; setPrefsMsg(''); })));
$('prefsSave').onclick = async () => {
  if (!user || !user.uid) return;
  const uid = user.uid, btn = $('prefsSave');
  const pay = PAY_METHODS.includes($('payMethod').value) ? $('payMethod').value : '', notes = $('kitchenNotes').value.trim().slice(0, 200);
  btn.disabled = true; setPrefsMsg('Guardando…', true);
  try {
    const f = await loadOrThrow();
    const save = f.setDoc(f.doc(f.db, 'users', uid), { paymentMethod: pay, kitchenNotes: notes }, { merge: true });
    await Promise.race([save, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 10000))]);
    paymentMethod = pay; kitchenNotes = notes; prefsDirty = false; $('kitchenNotes').value = notes;
    if (pay) { elegirPago(pay); try { localStorage.setItem(PAGO_KEY, pay); } catch (e) {} pintarPago(); }
    setPrefsMsg('✓ Preferencias guardadas', true); toast('Guardamos tus preferencias ✓');
  } catch (e) {
    console.error('[Z18] No se pudo guardar las preferencias:', e);
    setPrefsMsg('No pudimos guardar tus preferencias. Revisá tu conexión e intentá de nuevo.', false);
  } finally { btn.disabled = false; }
};

if (user && user.uid) loadProfile();                                    // visitante que vuelve con la sesión abierta: pinta su saldo y su favorita

const signIn = u => {
  user = { name: String(u.name || u.email || 'Cliente Z18').slice(0, 60), email: u.email || '', phone: u.phone || '', avatar: u.avatar || '', uid: u.uid || '', esLeyenda: false };
  perfilListo = false;                                  // la cuenta recién entró: sus datos todavía no llegaron
  saveSession();
  cargarEntrega();                                      // el nombre y el teléfono de la cuenta pasan al pedido (solo en los campos vacíos)
  paintUser(); closeAuth(); toast(`¡Hola, ${user.name}!`);
  loadProfile();                                        // trae favorita, preferencias e historial (y pinta las estrellas del menú)
};

$('accBtn').onclick = () => openAuth();
$('authOverlay').onclick = closeAuth;
$('authBack').onclick = () => $('auth').dataset.view === 'register' ? show('login') : closeAuth();   // «Atrás»
$('logout').onclick = () => {
  user = null; try { localStorage.removeItem('z18_session'); } catch (e) {}
  limpiarEntrega();                                                        // los datos de entrega no se quedan en un dispositivo compartido
  limpiarUltimo();                                                         // …ni «lo de siempre»
  dejarSeguimiento();                                                      // …ni el seguimiento del pedido
  loadFirebase().then(f => f.signOut(f.auth)).catch(() => {});   // correo, Google o Facebook: las 3 cierran sesión en Firebase
  puntosZ = lifetimeZ = 0; bono500Z = false; misionesZ = {}; semBorrador = {}; semMsg = {}; semEnCurso = {}; semVista = null; clearTimeout(lunesTimer); canjeArmado = null; msgCodigoZ(''); $('zCode').value = ''; favoriteBurger = paymentMethod = kitchenNotes = ''; userOrders = []; favEnVuelo.clear(); histVisibles = HIST_INICIAL; prefsDirty = false; perfilListo = false; setPrefsMsg('');   // que la próxima cuenta no vea estos datos
  paintProfile();
  paintUser(); closeAuth(); toast('Sesión cerrada');
};

// Avatar: se lee como Base64 y se guarda tanto en z18_users (permanente) como en la sesión activa
$('avatarEdit').onclick = () => $('avatarInput').click();
$('avatarInput').onchange = e => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file || !user) return;
  if (!file.type.startsWith('image/')) return toast('Elegí un archivo de imagen.');
  if (file.size > 2 * 1024 * 1024) return toast('La imagen pesa mucho, probá con una de hasta 2 MB.');
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = reader.result;
    user = { ...user, avatar: dataUrl };
    saveUsers(getUsers().map(u => sameAccount(u, user) ? { ...u, avatar: dataUrl } : u));
    saveSession();
    paintUser(); toast('Foto de perfil actualizada');
  };
  reader.onerror = () => toast('No pudimos leer esa imagen, probá de nuevo.');
  reader.readAsDataURL(file);
};

// Modo claro/oscuro: variables CSS en :root / [data-theme="light"], preferencia guardada en localStorage
const THEME_KEY = 'z18_theme';
const applyTheme = t => {
  document.documentElement.setAttribute('data-theme', t === 'light' ? 'light' : 'dark');
  $('themeToggle').checked = t === 'light';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'light' ? '#f7f4ef' : '#0a0b0d');
};
let savedTheme = 'dark'; try { savedTheme = localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark'; } catch (e) {}
applyTheme(savedTheme);
$('themeToggle').onchange = e => {
  const t = e.target.checked ? 'light' : 'dark';
  applyTheme(t);
  try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
};

// Tema del evento (Navidad…): si event-manager.js tiene un evento en curso (window.Z18Events), «Mi cuenta» muestra su interruptor.
// El gestor es el dueño de la elección (la aplica al instante y la guarda en localStorage, clave z18_evento_off); acá solo se refleja en pantalla.
const syncEvento = () => {
  const ev = window.Z18Events;
  $('eventoRow').hidden = !ev;                          // sin evento (o si el mod falló y se retiró): no hay interruptor
  if (!ev) return;
  $('eventoEmoji').textContent = ev.emoji || '';
  $('eventoNombre').textContent = `Tema de ${ev.nombre}`;
  $('eventoToggle').checked = !!ev.encendido;
};
$('eventoToggle').onchange = e => { const ev = window.Z18Events; if (ev) ev.elegir(e.target.checked); syncEvento(); };
syncEvento();
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!$('misionModal').classList.contains('hidden')) { if (!reclamando) cerrarMision(); return; }   // primero se cierra el modal de la misión…
  if (!$('auth').classList.contains('hidden')) closeAuth();                                         // …y recién después «Mi cuenta»
});

document.addEventListener('click', e => {
  const t = e.target.closest('[data-go],[data-open],[data-social],[data-eye]');
  if (!t) return;
  if (t.dataset.go) show(t.dataset.go);
  else if (t.dataset.open) openAuth(t.dataset.open);
  else if (t.dataset.eye) {                            // mostrar / ocultar contraseña
    const i = $(t.dataset.eye), hidden = i.type === 'password';
    i.type = hidden ? 'text' : 'password';
    t.setAttribute('aria-label', hidden ? 'Ocultar contraseña' : 'Mostrar contraseña');
    t.innerHTML = ico(hidden ? 'eye-slash-r' : 'eye-r');
  } else {                                             // botones sociales: Google / Facebook
    const provider = t.dataset.social, ferr = t.closest('form').querySelector('.ferr'), all = document.querySelectorAll('[data-social]');
    ferr.textContent = ''; all.forEach(b => { b.disabled = true; }); t.setAttribute('aria-busy', 'true');
    AUTH.social(provider).then(signIn)
      .catch(err => { ferr.textContent = err.message || `No pudimos conectar con ${provider}. Probá de nuevo.`; })
      .finally(() => { all.forEach(b => { b.disabled = false; }); t.removeAttribute('aria-busy'); });
  }
});

// Validación en vivo: al salir del campo, y mientras se corrige un error (la confirmación se compara al escribir)
document.addEventListener('focusout', e => { const i = e.target; if (i.dataset?.rule && (i.value || i.getAttribute('aria-invalid') === 'true')) check(i); });
document.addEventListener('input', e => {
  const i = e.target; if (!i.dataset?.rule) return;
  if (i.getAttribute('aria-invalid') === 'true' || i.dataset.rule === 'confirm') check(i);
  if (i.dataset.rule === 'newpass' && $('regConfirm').value) check($('regConfirm'));
});

// Envío: no avanza hasta que TODOS los campos sean válidos (incluida la coincidencia de contraseñas)
document.addEventListener('submit', async e => {
  const f = e.target.closest?.('form[data-auth]');
  if (!f) return;
  e.preventDefault();
  const inputs = [...f.querySelectorAll('[data-rule]')], ferr = f.querySelector('.ferr');
  const bad = inputs.filter(i => !check(i));
  if (bad.length) return bad[0].focus();
  const data = Object.fromEntries(inputs.map(i => [i.name, i.type === 'password' || i.dataset.rule === 'confirm' ? i.value : i.value.trim()]));
  delete data.confirm;
  const btn = f.querySelector('[type=submit]'), label = btn.textContent;
  btn.disabled = true; btn.textContent = 'Enviando…'; ferr.textContent = '';
  try { signIn(await AUTH[f.dataset.auth](data)); f.reset(); }
  catch (err) { ferr.textContent = err.message || 'No pudimos completar la acción. Probá de nuevo.'; }
  finally { btn.disabled = false; btn.textContent = label; }
});
paintUser();

/* ================= 6) NAVEGACIÓN Y DETALLES ================= */
// Chips de navegación + resaltado de la sección visible (el chip activo se centra en la barra)
const bar = $('navLinks');
bar.innerHTML = NAV.map(([id, t], k) => `<a href="#${id}" data-id="${id}" class="nl ${k ? '' : 'nl-hot'}">${k ? '' : ico('fire')}${t}</a>`).join('');
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  bar.querySelectorAll('.nl').forEach(l => l.classList.toggle('on', l.dataset.id === e.target.id));
  const on = bar.querySelector('.on');
  if (on) bar.scrollTo({ left: on.offsetLeft - (bar.clientWidth - on.clientWidth) / 2, behavior: 'smooth' });
}), { rootMargin: '-40% 0px -55% 0px' });
NAV.forEach(([id]) => io.observe($(id)));

// Botones estáticos de WhatsApp con mensaje precargado
document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(''); });

// El logo (logo.webp) ya está referenciado en el HTML: hero, footer, cabecera del modal y favicon
$('yr').textContent = new Date().getFullYear();

// Brasas flotando en el header (se omiten con "reducir movimiento")
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (let k = 0; k < 18; k++) {
    const e = document.createElement('span');
    e.className = 'ember';
    e.style.cssText = `left:${Math.random() * 100}%;--d:${5 + Math.random() * 6}s;--s:${2 + Math.random() * 4}px;animation-delay:-${Math.random() * 10}s`;
    $('embers').appendChild(e);
  }
}

/* ================= 7) LA WEB COMO APP: INSTALAR, SIN CONEXIÓN ================= */
/* ── INSTALAR LA APP ──────────────────────────────────────────────────────────────────────────────────────────────────
   La web se puede instalar en el celular (manifest.webmanifest + sw.js + íconos): queda un ícono en la pantalla de inicio y abre sin la barra del navegador.
     · Android, Chrome, Edge: el navegador avisa con `beforeinstallprompt`; se guarda ese aviso y el botón «Instalar la app de Z18» lo dispara.
     · iPhone / iPad: Safari no tiene ese aviso; el botón explica el camino («Compartir» → «Agregar a pantalla de inicio»).
     · Si ya se abrió como app instalada, si el navegador no puede instalar o si se está dentro del navegador de Instagram / Facebook / TikTok (ahí no se puede),
       el botón no aparece: los contenedores [data-instalar-caja] (pie de página) siguen ocultos. */
let avisoInstalar = null;                                              // el evento beforeinstallprompt, guardado hasta que el cliente toque «Instalar»
const comoApp = () => { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (e) { return false; } };
const esApple = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const syncInstalar = () => {
  const ver = !comoApp() && !IN_APP && (!!avisoInstalar || esApple());          // IN_APP: el navegador interno de Instagram, Facebook, TikTok… no puede instalar
  document.querySelectorAll('[data-instalar-caja]').forEach(c => { c.hidden = !ver; });
};
addEventListener('beforeinstallprompt', e => { e.preventDefault(); avisoInstalar = e; syncInstalar(); });
addEventListener('appinstalled', () => { avisoInstalar = null; syncInstalar(); toast('¡Listo! Z18 quedó en tu pantalla de inicio'); });
document.addEventListener('click', async e => {
  if (!e.target.closest('[data-instalar]')) return;
  vibrate();
  if (avisoInstalar) {
    const a = avisoInstalar; avisoInstalar = null;                     // el aviso se puede usar una sola vez
    try { a.prompt(); await a.userChoice; } catch (err) {}
    syncInstalar();
  } else toast('Tocá «Compartir» ⬆️ y elegí «Agregar a pantalla de inicio»', 6000);
});

/* ── COMPARTIR LA WEB ──────────────────────────────────────────────────────────
   El botón «Compartir la web» (en Ubicación) abre el menú de compartir del celular (WhatsApp, Instagram, Telegram…) con el enlace de la web; si el navegador no lo tiene
   (escritorio), copia el enlace y avisa. El enlace sale de la dirección canónica de index.html: si cambian de dominio, se cambia en un solo lugar. */
document.addEventListener('click', async e => {
  if (!e.target.closest('[data-compartir]')) return;
  vibrate();
  const url = (document.querySelector('link[rel="canonical"]') || {}).href || location.origin + '/';
  const datos = { title: 'Z18 Hamburguesería Artesanal & Grill', text: 'Pedí en Z18 🍔🔥 Hamburguesas artesanales con delivery en Paso de la Arena', url };
  if (navigator.share) {
    try { await navigator.share(datos); } catch (err) { /* la persona cerró el menú de compartir: no es un error */ }
    return;
  }
  try { await navigator.clipboard.writeText(url); toast('Enlace copiado 📋 Pegalo donde quieras compartirlo'); }
  catch (err) { window.open('https://wa.me/?text=' + encodeURIComponent(datos.text + ' ' + url), '_blank', 'noopener'); }
});

/* ── SIN CONEXIÓN ─────────────────────────────────────────────────────────────────────────────────────────────────────
   sw.js (ver su encabezado) guarda la web en el celular: abre más rápido y, sin señal, muestra el menú que ya se vio. Pedir sí necesita internet
   (WhatsApp y la cocina): al cortarse o volver la conexión, un aviso lo dice. */
addEventListener('offline', () => toast('Sin conexión: podés ver el menú, pero para pedir necesitás internet', 4200));
addEventListener('online', () => toast('Volvió la conexión 👌'));
if (navigator.onLine === false) toast('Sin conexión: podés ver el menú, pero para pedir necesitás internet', 4200);
if ('serviceWorker' in navigator) addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });   // si no se puede (navegador viejo, modo privado…), la web anda igual

syncInstalar();
pintarSiempre();

/* ══════════════════════════════ PRECIOS Y PRODUCTOS OCULTOS (panel → config/carta, lo lee stock.js) ══════════════════════════════
   Los precios de MENU siguen siendo los «originales»; el panel solo guarda los que se cambiaron. Si no se puede leer, quedan los originales. */
const ITEMS_CARTA = Object.entries(MENU).filter(([k]) => k !== 'gustos').flatMap(([, v]) => v);
const nombreItem = it => (Array.isArray(it) ? it[0] : it.n);
const PRECIO_ORIGINAL = Object.fromEntries([...ITEMS_CARTA.map(it => [nombreItem(it), Array.isArray(it) ? it[1] : it.p]), [UPSELL_A_NAME, UPSELL_A_PRICE]]);
// Ofertas del panel (Actualización 4): mientras no venzan, el precio de oferta manda y el de antes se muestra tachado
const precioBase = n => ((window.Z18Stock && window.Z18Stock.carta().precios) || {})[n] || PRECIO_ORIGINAL[n];
const ofertaDe = n => { const o = ((window.Z18Stock && window.Z18Stock.ofertas()) || {})[n]; return o && o.precio < precioBase(n) ? o : null; };
const precioVigente = n => (ofertaDe(n) || { precio: precioBase(n) }).precio;
const ponerCarta = (avisar = false) => {
  const cambiados = (window.Z18Stock && window.Z18Stock.carta().precios) || {};
  const enCarrito = total();
  ITEMS_CARTA.forEach(it => { const n = nombreItem(it), p = precioVigente(n); if (Array.isArray(it)) it[1] = p; else it.p = p; PRICE[n] = p; });
  PRICE[UPSELL_A_NAME] = cambiados[UPSELL_A_NAME] || UPSELL_A_PRICE;
  document.querySelectorAll('[data-add]').forEach(b => {
    const n = decodeURIComponent(b.dataset.add), caja = b.closest('.menu-card') || b.closest('li');
    if (!caja) return;
    const etiqueta = caja.querySelector('.price-tag'), consulta = caja.querySelector('a[href^="https://wa.me/"]');
    if (etiqueta) {
      etiqueta.textContent = money(PRICE[n]);
      if (ofertaDe(n)) { const s = document.createElement('s'); s.className = 'z18-antes'; s.textContent = money(precioBase(n)); etiqueta.prepend(s); }
    }
    if (consulta) consulta.href = wa(`${n} (${money(PRICE[n])})`);
    caja.style.display = oculto(n) ? 'none' : '';
  });
  pintarCartaGoogle();
  renderCart();
  pintarSiempre();
  if ($('zRewards').children.length) renderRecompensas();
  if (avisar && count() && total() !== enCarrito) toast(`Se actualizaron los precios. Tu total ahora es ${money(total())}.`, 4500);
};
document.addEventListener('z18:carta', () => ponerCarta(true));
document.addEventListener('z18:nuevos', () => {
  const antes = nuevosPuestos.map(x => x.n), enCarrito = total();
  ponerNuevos();
  const sacados = antes.filter(n => !(n in PRICE) && cart[n]);          // se borró u ocultó algo que estaba en el carrito
  sacados.forEach(n => { delete cart[n]; });
  window.Z18Stock.pintar();
  ponerCarta();
  if (sacados.length) toast(`Ya no está disponible y lo quitamos del carrito: ${sacados.join(', ')}`, 4500);
  else if (count() && total() !== enCarrito) toast(`Se actualizaron los precios. Tu total ahora es ${money(total())}.`, 4500);
});

/* ═══ Franja de aviso + ofertas con fecha de fin (Actualización 4) ═══ */
let franjaCerrada = ''; try { franjaCerrada = sessionStorage.getItem('z18_franja_cerrada') || ''; } catch (e) {}
const pintarFranja = () => {
  const x = ((window.Z18Stock && window.Z18Stock.avisos()) || [])[0];       // el más nuevo
  let f = document.getElementById('franjaAviso');
  if (!x || x.id === franjaCerrada) { if (f) f.remove(); return; }
  if (!f) {
    f = document.createElement('div'); f.id = 'franjaAviso'; f.className = 'z18-franja'; f.setAttribute('role', 'status');
    const cerrar = document.createElement('button'); cerrar.type = 'button'; cerrar.setAttribute('aria-label', 'Cerrar aviso'); cerrar.textContent = '×';
    cerrar.onclick = () => { franjaCerrada = f.dataset.id; try { sessionStorage.setItem('z18_franja_cerrada', franjaCerrada); } catch (e) {} f.remove(); };
    f.append(document.createElement('p'), cerrar);
    document.body.prepend(f);
  }
  f.dataset.id = x.id;
  const p = f.firstChild, t = document.createElement('strong'); t.textContent = x.titulo;
  p.replaceChildren(t); if (x.texto) p.append(' ' + x.texto);
};
let firmaOfertas = '';
const revisarOfertas = () => { const f = JSON.stringify(window.Z18Stock.ofertas()); if (f !== firmaOfertas) { firmaOfertas = f; ponerCarta(true); } };
document.addEventListener('z18:ofertas', revisarOfertas);
document.addEventListener('z18:avisos', () => { pintarFranja(); programarAvisos(); });
setInterval(() => { revisarOfertas(); pintarFranja(); programarAvisos(); }, 30000);    // vence una oferta o un aviso: sale solo, sin esperar la próxima lectura
revisarOfertas(); pintarFranja();


/* ═══ Tiempo estimado de entrega (Actualización 6) ═══
   Todo se configura en el panel (config/entrega) y la cocina publica cuántos pedidos tiene (config/cocina). Si algo falta o falla, simplemente no se muestra nada:
   nunca bloquea el pedido. Google Maps (o OpenRouteService) se usa recién cuando el cliente escribe su dirección. */
const ENTREGA = { gm: null, fallo: false, seq: 0, timer: 0 };
const CLAVE_GOOGLE = /^AIza[0-9A-Za-z_-]{35}$/;
const cargarGoogleMaps = clave => ENTREGA.gm || (ENTREGA.gm = new Promise((ok, mal) => {
  window.gm_authFailure = () => { ENTREGA.fallo = true; console.error('[Z18] Google Maps rechazó la clave (revisá en Google Cloud: facturación, APIs activadas y restricción por sitio).'); mal(new Error('auth')); };
  const s = document.createElement('script');
  s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(clave)}&v=weekly&loading=async`; s.async = true;
  s.onload = () => google.maps.importLibrary('routes').then(ok, mal);
  s.onerror = () => mal(new Error('no se pudo descargar Google Maps'));
  document.head.appendChild(s);
}).catch(e => { if (!ENTREGA.fallo) ENTREGA.gm = null; throw e; }));
const viajeDe = async (lib, origen, destino) => {
  if (lib.Route && lib.Route.computeRoutes) {
    const { routes } = await lib.Route.computeRoutes({ origin: origen, destination: destino, travelMode: 'DRIVING', fields: ['durationMillis', 'distanceMeters'] });
    const r = routes && routes[0];
    if (r && Number.isFinite(r.durationMillis)) return { min: r.durationMillis / 60000, km: (r.distanceMeters || 0) / 1000 };
  }
  if (lib.DirectionsService) {                                          // respaldo: el servicio anterior de Google
    const res = await new lib.DirectionsService().route({ origin: origen, destination: destino, travelMode: 'DRIVING' });
    const l = res.routes[0].legs[0]; return { min: l.duration.value / 60, km: l.distance.value / 1000 };
  }
  throw new Error('Google no devolvió una ruta');
};
const CLAVE_ORS = /^[A-Za-z0-9_=.\-]{20,200}$/;
// OpenRouteService (mapas abiertos, gratis): se busca la dirección y después la ruta en auto entre el local y ese punto
const viajeOrs = async (clave, origen, direccion) => {
  const q = new URLSearchParams({ api_key: clave, text: `${direccion}, Montevideo, Uruguay`, 'boundary.country': 'UY', 'focus.point.lat': origen.lat, 'focus.point.lon': origen.lng, size: '1' });
  const g = await fetch('https://api.openrouteservice.org/geocode/search?' + q);
  if (!g.ok) throw new Error('buscar la dirección: HTTP ' + g.status);
  const c = (((await g.json()).features || [])[0] || {}).geometry;
  const [lng, lat] = (c && c.coordinates) || [];
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) throw new Error('no se encontró la dirección');
  if (Math.abs(lat - origen.lat) > 1 || Math.abs(lng - origen.lng) > 1) throw new Error('la dirección quedó fuera de Montevideo');
  const r = await fetch(`https://api.openrouteservice.org/v2/directions/driving-car?api_key=${encodeURIComponent(clave)}&start=${origen.lng},${origen.lat}&end=${lng},${lat}`);
  if (!r.ok) throw new Error('calcular la ruta: HTTP ' + r.status);
  const s = ((((await r.json()).features || [])[0] || {}).properties || {}).summary;
  if (!s || !Number.isFinite(s.duration)) throw new Error('no hay ruta');
  return { min: s.duration / 60, km: (s.distance || 0) / 1000 };
};
const entre = (x, d, lo, hi) => (Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : d);
const estimarEntrega = async direccion => {
  const cfg = await window.Z18Stock.config('entrega');
  const ors = cfg.proveedor === 'ors';
  if (cfg.activo !== true || !(ors ? CLAVE_ORS : CLAVE_GOOGLE).test(cfg.clave || '') || !Number.isFinite(cfg.lat) || !Number.isFinite(cfg.lng)) return null;   // sin configurar: no se muestra nada
  const cocina = await window.Z18Stock.config('cocina').catch(() => ({}));
  const fresco = Number.isFinite(cocina.actualizadoEn) && Date.now() - cocina.actualizadoEn < 20 * 60e3;   // si el panel de cocina está cerrado, el dato es viejo y no se usa
  const activos = fresco && Number.isInteger(cocina.activos) ? entre(cocina.activos, 0, 0, 30) : 0;
  const enCocina = Math.min(90, entre(cfg.baseMin, 15, 0, 90) + entre(cfg.porPedidoMin, 3, 0, 30) * activos);
  const origen = { lat: cfg.lat, lng: cfg.lng };
  const viaje = ors ? await viajeOrs(cfg.clave, origen, direccion) : await viajeDe(await cargarGoogleMaps(cfg.clave), origen, `${direccion}, Montevideo, Uruguay`);
  const total = enCocina + viaje.min + entre(cfg.margenMin, 5, 0, 30), lo = Math.max(10, Math.floor(total / 5) * 5);
  return { lo, hi: lo + 10, lejos: viaje.km > entre(cfg.maxKm, 15, 1, 60) };
};
const pintarTiempo = texto => {
  let p = $('entTiempo');
  if (!texto) { if (p) p.hidden = true; return; }
  if (!p) { p = document.createElement('p'); p.id = 'entTiempo'; p.className = 'mt-1 text-xs text-muted'; p.setAttribute('aria-live', 'polite'); $('entDireccionErr').after(p); }
  p.hidden = false; p.textContent = texto;
};
const revisarTiempo = () => {
  clearTimeout(ENTREGA.timer);
  const dir = limpioEnt($('entDireccion').value);
  if (dir.length < 8 || ENTREGA.fallo) { ENTREGA.seq++; pintarTiempo(''); return; }
  ENTREGA.timer = setTimeout(async () => {
    const mia = ++ENTREGA.seq;
    try {
      const r = await estimarEntrega(dir);
      if (mia !== ENTREGA.seq) return;
      pintarTiempo(!r ? '' : r.lejos ? 'Tu dirección parece quedar lejos. Consultanos por WhatsApp antes de pedir.' : `⏱️ Tiempo estimado: entre ${r.lo} y ${r.hi} min (aproximado)`);
    } catch (e) {
      if (mia !== ENTREGA.seq) return;
      console.warn('[Z18] No se pudo calcular el tiempo de entrega:', e && e.message);
      pintarTiempo(ENTREGA.fallo ? '' : 'No pudimos calcular el tiempo con esa dirección. Podés pedir igual.');
    }
  }, 1200);
};
$('entDireccion').addEventListener('input', revisarTiempo);
$('cartBtn').addEventListener('click', () => setTimeout(revisarTiempo, 400));      // la dirección puede venir guardada de antes


/* ═══ Horario del local editable desde el panel (Actualización 8) ═══
   Si el panel guardó un horario (config/horario) manda ese; si no existe o está roto, sigue valiendo la tabla HORARIO de arriba.
   El pie de página y los datos para Google siguen diciendo lo que está escrito en index.html. */
const TURNOS_BASE = TURNOS.map(t => t.map(x => [...x]));
const turnosDeTexto = s => (s ? s.split(',').map(t => t.split('-').map(horaAMin)).filter(([x, y]) => x < 1440 && x < y && y <= 2880) : []);
const fusionarTurnos = t => { const m = []; t.sort((x, y) => x[0] - y[0]).forEach(([x, y]) => { const u = m[m.length - 1]; if (u && x <= u[1]) u[1] = Math.max(u[1], y); else m.push([x, y]); }); return m; };
const aplicarHorario = () => {
  const h = window.Z18Stock && window.Z18Stock.horario();
  TURNOS.forEach((t, i) => { t.length = 0; t.push(...(h ? fusionarTurnos(turnosDeTexto(h.dias[Object.keys(DIA)[i]])) : TURNOS_BASE[i])); });
  Object.keys(EXCEPCIONES).forEach(k => delete EXCEPCIONES[k]);
  ponerFeriados();
  if (h) h.excepciones.forEach(x => { EXCEPCIONES[x.fecha] = fusionarTurnos(turnosDeTexto(x.turnos)); });
  pintarEstadoLocal();
  pintarTablaHorarios();
};
document.addEventListener('z18:horario', aplicarHorario);
aplicarHorario();


/* ═══ Nombre, descripción y foto de productos que ya existían, cambiados desde el panel (Actualización 9) ═══
   El nombre «de verdad» (el que usan el carrito, el stock y los pedidos) NO cambia: el cambio es solo lo que se ve en la tarjeta. */
const ponerEdiciones = () => {
  const porNombre = new Map(((window.Z18Stock && window.Z18Stock.ediciones()) || []).map(x => [x.clave, x]));
  document.querySelectorAll('[data-add]').forEach(b => {
    const caja = b.closest('.menu-card');
    if (!caja || caja.dataset.nuevo) return;      // los productos nuevos se editan en su pestaña
    const n = decodeURIComponent(b.dataset.add), x = porNombre.get(n), h = caja.querySelector('h3'), pie = caja.querySelector('.p-5');
    if (!h || !pie) return;
    if (h.dataset.orig === undefined) h.dataset.orig = h.textContent;
    h.textContent = x && x.nombre ? x.nombre : h.dataset.orig;
    let p = pie.querySelector('p');
    if (!p && x && x.descripcion) { p = document.createElement('p'); p.className = 'text-sm leading-relaxed text-muted'; p.dataset.creada = '1'; h.parentElement.after(p); }
    if (p) {
      if (p.dataset.orig === undefined) p.dataset.orig = p.textContent;
      p.textContent = x && x.descripcion ? x.descripcion : p.dataset.orig;
      if (!p.textContent) p.remove();
    }
    const marco = caja.querySelector('.photo');
    if (marco) {
      let im = marco.querySelector('img');
      if (x && x.foto) {
        if (!im) { im = document.createElement('img'); im.alt = h.textContent; im.decoding = 'async'; marco.prepend(im); im.dataset.creada = '1'; }
        else if (im.dataset.orig === undefined) im.dataset.orig = im.getAttribute('src') || '';
        im.src = x.foto; im.alt = h.textContent;
      } else if (im && im.dataset.orig !== undefined) { im.src = im.dataset.orig; im.alt = h.textContent; }
      else if (im && im.dataset.creada) im.remove();
    }
  });
};
document.addEventListener('z18:ediciones', ponerEdiciones);
ponerEdiciones();

/* ══════════════════════════════ AMBIENTE · el fondo de la carta ══════════════════════════════
   Un solo fondo fijo con una capa por sector (styles.css, «AMBIENTES DE LA CARTA»). Cuando un sector llega a la mitad de la pantalla, su capa aparece y la anterior
   se desvanece. Si algo falla, la web queda con su fondo de siempre. */
(() => {
  const sectores = [...document.querySelectorAll('main > section[data-t]')];
  if (!sectores.length || !('IntersectionObserver' in window)) return;
  const fondo = document.createElement('div');
  fondo.id = 'ambiente';
  fondo.setAttribute('aria-hidden', 'true');
  fondo.innerHTML = sectores.map(s => `<i data-a="${s.id}"></i>`).join('');
  document.body.prepend(fondo);
  const ver = id => [...fondo.children].forEach(c => c.classList.toggle('on', c.dataset.a === id));
  ver(sectores[0].id);
  const ojo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) ver(e.target.id); }), { rootMargin: '-55% 0px -44% 0px' });
  sectores.forEach(s => ojo.observe(s));
})();

/* «Nuestros horarios» del final: sigue al panel (horario guardado y días especiales de las próximas dos semanas) y marca con «Hoy» la fila que corresponde.
   Sin horario en el panel queda la tabla escrita en index.html. Es una función declarada porque aplicarHorario() la llama antes de llegar hasta acá. */
function pintarTablaHorarios() {
  const caja = document.querySelector('#info .hor-tabla');
  if (!caja) return;
  if (pintarTablaHorarios.escrita === undefined) pintarTablaHorarios.escrita = caja.innerHTML;
  const h = window.Z18Stock && window.Z18Stock.horario();
  const ahora = Date.now(), hoy = medianoche(ahora), dia = diaDeSemana(ahora);
  const nodo = (tag, clase, texto) => { const e = document.createElement(tag); if (clase) e.className = clase; if (texto) e.textContent = texto; return e; };   // textContent: la nota la escribe una persona
  const fila = (nombre, turnos, nota) => {
    const p = nodo('p', nota ? 'hor con-nota' : 'hor'), b = nodo('b', turnos.length ? 'price-tag' : 'price-tag cerrado');
    if (turnos.length) turnos.forEach(([a, c]) => b.append(nodo('span', 'turno', `${hhmm(a)} a ${hhmm(c)} hs`)));
    else b.textContent = 'Cerrado';
    p.append(nodo('span', 'dia', nombre), b);
    if (nota) p.append(nodo('small', 'hor-nota', nota));
    return p;
  };
  if (!h) caja.innerHTML = pintarTablaHorarios.escrita;
  else {
    // los días con el mismo horario van juntos (domingo primero, como está escrito en index.html); los cerrados, al final
    const grupos = new Map();
    [6, 0, 1, 2, 3, 4, 5].forEach(d => { const k = JSON.stringify(TURNOS[d]); if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(d); });
    const nombres = ds => { const n = ds.map(d => DIAS_LARGOS[d]); const t = n.length > 1 ? `${n.slice(0, -1).join(', ')} y ${n[n.length - 1]}` : n[0]; return t[0].toUpperCase() + t.slice(1); };
    caja.replaceChildren(...[...grupos].sort(([a], [b]) => (a === '[]') - (b === '[]')).map(([k, ds]) => {
      const p = fila(ds.length === 7 ? 'Todos los días' : nombres(ds), JSON.parse(k));
      p.dataset.dias = ds.join(',');
      return p;
    }));
  }
  const desde = fechaIso(hoy), hasta = fechaIso(hoy + 13 * DIA_MS);
  const especiales = Object.keys(EXCEPCIONES).filter(f => f >= desde && f <= hasta).sort();
  if (!EXCEPCIONES[desde]) caja.querySelectorAll('.hor').forEach(f => f.classList.toggle('hoy', f.dataset.dias.split(',').includes(String(dia))));
  if (especiales.length) {
    caja.append(nodo('p', 'hor-titulo', 'Días especiales'));
    especiales.forEach(f => {
      const ms = Date.parse(`${f}T00:00:00-03:00`), nombre = DIAS_LARGOS[diaDeSemana(ms)];
      const delPanel = ((h && h.excepciones) || []).filter(x => x.fecha === f);
      const nota = delPanel.length ? delPanel.map(x => x.nota).filter(Boolean).pop() : FERIADOS[f];
      const p = fila(`${nombre[0].toUpperCase()}${nombre.slice(1)} ${f.slice(8)}/${f.slice(5, 7)}`, EXCEPCIONES[f], nota);
      if (f === desde) p.classList.add('hoy');
      caja.append(p);
    });
  }
}
pintarTablaHorarios();
document.addEventListener('visibilitychange', () => { if (!document.hidden) pintarTablaHorarios(); });

/* ═══ BARRA DE PEDIDO: con productos en el carrito, el botón redondo pasa a ser una barra «N · Ver pedido · $total» ═══
   Es el mismo #cartBtn (mismos toques y animaciones de las fechas). Al subir el total, el número cuenta y salta «+$…». */
function pintarBarra(c, t) {
  const b = document.getElementById('cartBtn'), num = b && b.querySelector('.barra-total');
  if (!num) return;
  const antes = pintarBarra.total; pintarBarra.total = t;
  document.body.classList.toggle('con-barra', c > 0);
  b.setAttribute('aria-label', c ? `Ver pedido: ${c} ${c === 1 ? 'producto' : 'productos'}, ${money(t)}` : 'Abrir carrito');
  cancelAnimationFrame(pintarBarra.cuadro);
  if (antes === undefined || t <= antes || matchMedia('(prefers-reduced-motion: reduce)').matches) { num.textContent = money(t); return; }
  const t0 = performance.now(), paso = ahora => {
    const k = Math.min(1, (ahora - t0) / 450);
    num.textContent = money(Math.round(antes + (t - antes) * (1 - Math.pow(1 - k, 3))));
    if (k < 1) pintarBarra.cuadro = requestAnimationFrame(paso);
  };
  pintarBarra.cuadro = requestAnimationFrame(paso);
  b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  const mas = document.createElement('span');
  mas.className = 'barra-mas'; mas.setAttribute('aria-hidden', 'true'); mas.textContent = `+${money(t - antes)}`;
  b.append(mas);
  setTimeout(() => mas.remove(), 900);
}





/* ═══ FICHA DE LA HAMBURGUESA, LA PIZZETA Y LA MILANESA: se abre al tocar la foto, el nombre o «Ver en 3D» (también bebidas, papas, salchipapa, combos y Dupla) ═══
   El modelo 3D (burger3d.js, que se baja recién acá) se arma con lo que dice la descripción de la tarjeta,
   así que respeta los cambios hechos desde el panel. Se puede girar, separar en capas, sacar ingredientes y sumar extras o gustos. */
(() => {
  const GRILLAS = '#burgersGrid .menu-card, #combosGrid .menu-card, #kidsGrid .menu-card, #pizzasGrid .menu-card, #promosGrid .menu-card, #milasGrid .menu-card, #drinksGrid .menu-card, #minutasGrid .menu-card';

  /* ── milanesas al plato: lo que puede llevar arriba, de abajo hacia arriba [capa, nombre, cómo se reconoce en la descripción] ── */
  const DE_MILA = [
    ['milaJamon', 'Jamón', /jam[oó]n/i], ['milaMuzza', 'Muzzarella', /m[ou]zz?arella/i], ['milaCheddar', 'Cheddar', /cheddar/i],
    ['milaPanceta', 'Panceta', /panceta|bacon/i], ['milaHuevo', 'Huevo frito', /huevo/i], ['milaSalsa', 'Salsa', /\bsalsa\b|\btuco\b/i]
  ];
  /* ── bebidas: las que tienen modelo 3D [producto de la carta → modelo] y cómo se alternan los tamaños desde la ficha ── */
  const COCAS = [['600 ml', 'Coca-Cola 600 ml', 'coca600'], ['1,5 L', 'Coca-Cola 1.5 L', 'coca15']];
  const CON_FOTO = ['coca600', 'coca15', 'lata', 'coca600z', 'coca15z'];      // se muestran con la foto del producto (burger3d.js), no con un modelo dibujado
  const BEBIDAS_SUELTAS = {
    'Coca-Cola 600 ml': { modelo: 'coca600', tamanos: COCAS }, 'Coca-Cola 1.5 L': { modelo: 'coca15', tamanos: COCAS },
    'Smith44 (473 ml)': { modelo: 'lata', tamanos: [] }
  };
  // en los combos se elige una: [cómo se escribe, producto de la carta (para saber si está agotada), modelo 3D]
  const BEBIDAS_COMBO = [['Coca-Cola 600 ml', 'Coca-Cola 600 ml', 'coca600'], ['Coca-Cola Zero 600 ml', 'Coca-Cola 600 ml', 'coca600z'], ['Smith44 473 ml', 'Smith44 (473 ml)', 'lata']];
  const MEJORA_PAPAS = 'Mejora de papas: cheddar y bacon';      // el mismo renglón que ofrece «¡Coronemos el pedido!» (+$50)

  /* ── pizzetas: cómo se dibuja cada gusto [tipo de capa, orden, cómo se reconoce en una descripción] ── */
  const GUSTOS = {
    'Extra muzzarella': ['muzzaExtra', 1, /extra\s+m[ou]zz?arella|doble\s+m[ou]zz?a/i],
    'Papas fritas': ['papasFritas', 2, /papas/i],
    'Jamón cocido': ['jamonTrozos', 3, /jam[oó]n/i],
    'Panceta ahumada': ['pancetaTrozos', 4, /panceta|bacon/i],
    'Morrón asado': ['morron', 5, /morr[oó]n/i],
    'Cebolla caramelizada': ['cebollaPizza', 6, /cebolla/i],
    'Huevo frito (4 unidades)': ['huevos', 7, /huevo/i],
    'Aceitunas verdes': ['aceitunas', 8, /aceituna/i]
  };
  // Las promos que se arman: cuántas pizzetas, cuántos gustos vienen incluidos y qué bebida se elige
  const PROMOS = {
    // «puesta»: la bebida ya viene elegida (la de siempre); solo se anota si la cambian
    'Súper Promo Pizzeta': { pizzetas: 1, incluidos: 3, puesta: true, bebidas: [['Coca-Cola 1,5 L', 'Coca-Cola 1.5 L', 'coca15'], ['Coca-Cola Zero 1,5 L', 'Coca-Cola 1.5 L', 'coca15z']] },
    'Súper Promo Dupla': { pizzetas: 2, incluidos: 0, bebidas: [['Coca-Cola 1,5 L', 'Coca-Cola 1.5 L', 'coca15'], ['Coca-Cola Zero 1,5 L', 'Coca-Cola 1.5 L', 'coca15z'], ['2 Smith44', 'Smith44 (473 ml)', 'latas']] }     // [cómo se escribe, producto de la carta, modelo 3D]
  };
  /* ── papas en su vaso (dos versiones que se alternan desde la ficha) y salchipapa en su bandeja ── */
  const PAPAS = [['Solas', 'Papas fritas'], ['Con cheddar y bacon', 'Papas con cheddar y bacon']];      // [cómo se escribe, producto de la carta]
  // lo que se le puede sacar a la salchipapa, de abajo hacia arriba [capa, nombre, cómo se reconoce en la descripción]
  const DE_SALCHI = [['salchiPancho', 'Pancho', /pancho|salchich/i], ['salchiCheddar', 'Cheddar', /cheddar/i], ['salchiBacon', 'Bacon', /bacon|panceta/i], ['salchiHuevo', 'Huevo frito', /huevo/i]];
  const nombreDe = caja => { const b = caja && caja.querySelector('[data-add]'); return b ? decodeURIComponent(b.dataset.add) : ''; };
  const textoDe = caja => { const h = caja && caja.querySelector('h3'), p = h && h.parentElement.nextElementSibling; return p && p.tagName === 'P' ? p.textContent : ''; };
  const titulo = caja => caja.querySelector('h3').textContent.trim();

  // La tarjeta de la que sale la receta: la propia o, en un combo, la de su hamburguesa
  const baseDe = caja => {
    if (!caja.closest('#combosGrid')) return caja;
    const buscada = titulo(caja).replace(/^combo\s+/i, '').toLowerCase();
    return [...document.querySelectorAll('#burgersGrid .menu-card')].find(c => titulo(c).toLowerCase() === buscada) || null;
  };
  const datos = caja => {
    const n = nombreDe(caja);
    if (caja.closest('#drinksGrid')) return n in BEBIDAS_SUELTAS && n in PRICE ? { n, caja, base: caja, suelta: BEBIDAS_SUELTAS[n] } : null;
    if (caja.closest('#pizzasGrid, #promosGrid')) {
      const promo = caja.closest('#promosGrid') ? PROMOS[n] : { pizzetas: 1, incluidos: 0, bebidas: [] };
      return n && n in PRICE && promo ? { n, caja, base: caja, promo } : null;
    }
    if (caja.closest('#milasGrid')) return n && n in PRICE ? { n, caja, base: caja, mila: true } : null;
    if (caja.closest('#minutasGrid')) {
      if (!(n in PRICE)) return null;
      if (/salchipapa/i.test(n)) return { n, caja, base: caja, papas: 'bandeja' };
      return PAPAS.some(([, prod]) => prod === n) ? { n, caja, base: caja, papas: 'vaso' } : null;
    }
    if (caja.closest('#combosGrid') && /salchipapa/i.test(n)) {          // el combo de salchipapa: el mismo plato, con su bebida
      const base = [...document.querySelectorAll('#minutasGrid .menu-card')].find(c => /salchipapa/i.test(nombreDe(c)));
      return n in PRICE && base ? { n, caja, base, papas: 'bandeja', bebidas: BEBIDAS_COMBO } : null;
    }
    const base = n && n in PRICE ? baseDe(caja) : null;
    if (!base) return null;
    if (caja.closest('#kidsGrid') && /nugget/i.test(n)) return { n, caja, base: caja, papas: 'nuggets' };
    if (caja.closest('#kidsGrid') && !/medall|hamburg|\bres\b/i.test(textoDe(base))) return null;
    return { n, caja, base, bebidas: caja.closest('#combosGrid') ? BEBIDAS_COMBO : [] };
  };

  /* La receta: qué capas tiene según su descripción, de abajo hacia arriba. [tipo de capa, cómo se busca, nombre, orden] */
  const INGREDIENTES = [
    ['salsaZ', /salsa z\b/i, 'Salsa Z', 1],
    ['muzza', /m[ou]zz?arella|muzza/i, 'Mozzarella', 30],
    ['jamon', /jam[oó]n/i, 'Jamón', 31],
    ['huevo', /huevo/i, 'Huevo frito', 32],
    ['cebollaSmash', /cebolla smash/i, 'Cebolla smash', 33],
    ['cebolla', /cebolla caramelizada|cebolla(?!\s+(smash|crispy|crujiente))/i, 'Cebolla caramelizada', 34],
    ['panceta', /bacon|panceta/i, 'Bacon', 35],
    ['cebollaCrispy', /cebolla (crispy|crujiente)|aros de cebolla/i, 'Cebolla crispy', 36],
    ['tomate', /tomate/i, 'Tomate', 37],
    ['lechuga', /lechuga/i, 'Lechuga', 38],
    ['bbq', /bbq|barbacoa/i, 'Salsa BBQ', 39]
  ];
  const receta = desc => {
    const medallones = /triple|3\s*x/i.test(desc) ? 3 : /doble|2\s*x/i.test(desc) ? 2 : 1;
    const hay = INGREDIENTES.filter(([, re]) => re.test(desc)).map(([tipo, , nombre, orden]) => ({
      tipo, orden, nombre: tipo === 'panceta' && /panceta/i.test(desc) && !/bacon/i.test(desc) ? 'Panceta' : tipo === 'cebolla' && !/caramelizada/i.test(desc) ? 'Cebolla' : nombre
    }));
    if (/cheddar/i.test(desc)) hay.push({ tipo: 'cheddar', orden: 11, nombre: 'Cheddar' });
    return { medallones, hay: hay.sort((a, b) => a.orden - b.orden) };
  };
  const tipoDeExtra = x => /medall|carne/i.test(x) ? 'carne' : /huevo/i.test(x) ? 'huevo' : /bacon|panceta/i.test(x) ? 'panceta' : /cheddar/i.test(x) ? 'cheddar'
    : /m[ou]zz?arella/i.test(x) ? 'muzza' : /jam[oó]n/i.test(x) ? 'jamon' : /tomate/i.test(x) ? 'tomate' : /lechuga/i.test(x) ? 'lechuga' : /cebolla/i.test(x) ? 'cebolla' : '';
  // Las capas que dibuja el 3D: la receta, menos lo que se sacó, más los extras elegidos
  const capasDe = (r, sin, extras) => {
    const lista = [{ id: 'pan-abajo', tipo: 'panAbajo', nombre: 'Pan', orden: 0 }], n = r.medallones;
    const conQueso = r.hay.some(i => i.tipo === 'cheddar') && !sin.includes('Cheddar');
    for (let k = 0; k < n; k++) {
      lista.push({ id: 'carne-' + k, tipo: 'carne', nombre: 'Medallón', orden: 10 + k * 2 });
      if (conQueso) lista.push({ id: 'cheddar-' + k, tipo: 'cheddar', nombre: 'Cheddar', orden: 11 + k * 2 });
    }
    r.hay.filter(i => i.tipo !== 'cheddar' && !sin.includes(i.nombre)).forEach(i => lista.push({ id: i.tipo, tipo: i.tipo, nombre: i.nombre, orden: i.orden }));
    extras.forEach(x => {
      const tipo = tipoDeExtra(x); if (!tipo) return;                  // un extra que el 3D no sabe dibujar igual se suma al pedido
      const igual = INGREDIENTES.find(i => i[0] === tipo);
      const orden = tipo === 'carne' ? 10 + n * 2 : tipo === 'cheddar' ? 9.5 + n * 2 + (extras.some(e => tipoDeExtra(e) === 'carne') ? 1 : 0) : igual[3] + .5;
      lista.push({ id: 'x-' + x, tipo, nombre: '+ ' + x.replace(/\s*\(.*\)$/, ''), orden });
    });
    lista.push({ id: 'pan-arriba', tipo: 'panArriba', nombre: 'Pan', orden: 100 });
    return lista.sort((a, b) => a.orden - b.orden);
  };

  /* ── la ventana ── */
  const ficha = document.createElement('dialog');
  ficha.id = 'ficha'; ficha.setAttribute('aria-labelledby', 'fichaTitulo');
  ficha.innerHTML = `
    <div class="ficha-caja">
      <div class="ficha-escena">
        <img class="ficha-foto" alt="" hidden>
        <div class="ficha-3d" tabindex="0" role="img"></div>
        <p class="ficha-cargando" role="status">Armando tu hamburguesa…</p>
        <p class="ficha-pista" aria-hidden="true">Arrastrá para girarla</p>
        <div class="ficha-vistas">
          <button type="button" data-f="capas" aria-pressed="false">Separar capas</button>
          <button type="button" data-f="foto" aria-pressed="false">Ver foto</button>
        </div>
        <p class="ficha-aviso">Modelo ilustrativo</p>
      </div>
      <div class="ficha-lado">
        <div class="ficha-scroll">
          <div class="ficha-cab"><h3 id="fichaTitulo" tabindex="-1" autofocus></h3><span class="price-tag"></span></div>
          <p class="ficha-desc"></p>
          <fieldset class="ficha-grupo ficha-cuales" hidden><legend>Armá cada una</legend><div></div></fieldset>
          <fieldset class="ficha-grupo ficha-tamano" hidden><legend>Tamaño <small>tocá para cambiar</small></legend><div></div></fieldset>
          <fieldset class="ficha-grupo ficha-sabor" hidden><legend>Sabor <small>tocá para cambiar</small></legend><div></div></fieldset>
          <fieldset class="ficha-grupo ficha-trae"><legend>Trae <small>tocá para sacar</small></legend><div></div></fieldset>
          <fieldset class="ficha-grupo ficha-extras"><legend>Sumale <small>caen arriba</small></legend><div></div></fieldset>
          <fieldset class="ficha-grupo ficha-bebida" hidden><legend>Bebida <small>elegí una</small></legend><div></div></fieldset>
          <label class="ficha-nota"><span>¿Algo más para la cocina? (opcional)</span><input type="text" maxlength="60" placeholder="Ej.: la carne bien cocida" autocomplete="off"></label>
        </div>
        <div class="ficha-pie">
          <div class="paso"><button type="button" class="qty" data-f="menos" aria-label="Una menos">−</button><b aria-live="polite">1</b><button type="button" class="qty" data-f="mas" aria-label="Una más">+</button></div>
          <button type="button" class="btn-fire ficha-agregar" data-f="agregar"></button>
        </div>
      </div>
      <button type="button" class="ficha-cerrar" data-f="cerrar" aria-label="Cerrar">✕</button>
    </div>`;
  document.body.append(ficha);
  const en = s => ficha.querySelector(s);
  const escena = en('.ficha-escena'), caja3d = en('.ficha-3d'), foto = en('.ficha-foto');
  let actual = '', q = 1, rec = null, visor = null, turno = 0, fallo3d = false;
  let M = null;                         // si es una milanesa: { para: 1 | 2, trae: [[capa, nombre]], dip }
  let P = null;                         // si es una pizzeta: { pizzetas, incluidos, bebidas, queso, trae, gustos: [[…], […]], cual }
  let D = null;                         // si es una bebida suelta: { modelo, tamanos, zero }
  let F = null;                         // si son papas o nuggets: { forma: 'vaso' | 'bandeja' | 'nuggets', versiones, desc }
  let ops = [], elegida = '';           // bebida a elegir (combos y Dupla): las opciones y la elegida
  // Los dos papeles de la caja (blanco con lunares negros y ajedrez azul): se van alternando; en la Dupla, uno cada pizzeta
  const PAPELES = ['puntos', 'cuadros'];
  let vez = 0, espera = null;
  const papelDe = () => PAPELES[(P.papel + P.cual) % 2];
  const sinElegidos = () => [...ficha.querySelectorAll('.ficha-trae [aria-pressed="false"]')].map(b => b.dataset.v);
  const extrasElegidos = () => [...ficha.querySelectorAll('.ficha-extras [aria-pressed="true"]')].map(b => b.dataset.v);
  const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── pizzetas: qué capas, qué se cobra ── */
  const recetaPizza = (nombre, desc) => {
    const todo = `${nombre} ${desc}`;
    return {
      queso: /m[ou]zz?a/i.test(todo) && !/s[oó]lo salsa/i.test(nombre),
      trae: Object.keys(GUSTOS).filter(g => GUSTOS[g][2].test(todo))
    };
  };
  const capasPizza = () => {
    const p = `p${P.cual}-`, lista = [{ id: p + 'masa', tipo: 'masaPizza', nombre: 'Masa' }, { id: p + 'salsa', tipo: P.queso ? 'salsaBajoQueso' : 'salsaPizza', nombre: 'Salsa' }];
    if (P.queso) lista.push({ id: p + 'muzza', tipo: 'muzzaPizza', nombre: 'Muzzarella' });
    const sin = sinElegidos();
    [...new Set([...P.trae.filter(g => !sin.includes(g)), ...P.gustos[P.cual]])].filter(g => GUSTOS[g]).sort((a, b) => GUSTOS[a][1] - GUSTOS[b][1])
      .forEach(g => lista.push({ id: p + GUSTOS[g][0], tipo: GUSTOS[g][0], nombre: g.replace(/\s*\(.*\)$/, '') }));
    return lista;
  };
  /* ── milanesas ── */
  const recetaMila = (nombre, desc) => {
    const todo = `${nombre} ${desc}`;
    return {
      para: /para\s*(2|dos)\b/i.test(todo) ? 2 : 1,
      trae: DE_MILA.filter(([, , re]) => re.test(todo)).map(([tipo, n]) => [tipo, n]),
      dip: /cheddar/i.test(todo) ? '#e9936a' : '#efe3b4'
    };
  };
  // napolitana: milanesa, salsa, jamón, muzzarella y un poco más de salsa (el botón «Salsa» saca las dos)
  const capasMila = () => {
    const sin = sinElegidos(), puestas = M.trae.filter(([, n]) => !sin.includes(n)), conSalsa = puestas.some(([tipo]) => tipo === 'milaSalsa');
    return [{ id: 'mila', tipo: 'milaBase', nombre: M.para > 1 ? 'Milanesas' : 'Milanesa' },
      ...(conSalsa ? [{ id: 'salsa-base', tipo: 'milaSalsaBase', nombre: 'Salsa' }] : []),
      ...puestas.map(([tipo, n]) => ({ id: tipo, tipo, nombre: tipo === 'milaSalsa' ? 'Más salsa' : n }))];
  };
  /* ── papas y salchipapa ── */
  const traePapas = () => F.forma === 'nuggets' ? [] : F.forma === 'bandeja' ? DE_SALCHI.filter(([, , re]) => re.test(F.desc)).map(([, n]) => n)
    : /cheddar/i.test(actual) ? ['Cheddar', 'Bacon'] : [];
  const capasPapas = () => {
    if (F.forma === 'nuggets') return [{ id: 'papel', tipo: 'papelNuggets', nombre: 'Papel' }, { id: 'nuggets', tipo: 'nuggets', nombre: 'Nuggets' }];
    const sin = sinElegidos(), puestas = traePapas().filter(n => !sin.includes(n));
    if (F.forma === 'bandeja') return [{ id: 'bandeja', tipo: 'bandeja', nombre: 'Bandeja' }, { id: 'papas', tipo: 'salchiPapas', nombre: 'Papas fritas' },
      ...DE_SALCHI.filter(([, n]) => puestas.includes(n)).map(([tipo, n]) => ({ id: tipo, tipo, nombre: n }))];
    return [{ id: 'vaso', tipo: 'vaso', nombre: 'Vaso' }, { id: 'papas', tipo: 'vasoPapas', nombre: 'Papas fritas' },
      ...puestas.map(n => ({ id: n, tipo: 'vaso' + n, nombre: n }))];
  };
  const pintarTrae = () => {                                            // los ingredientes que se pueden sacar, de arriba hacia abajo
    const sacables = traePapas().reverse();
    en('.ficha-trae > div').replaceChildren(...sacables.map(n => chip(n, n, 0, true)));
    en('.ficha-trae').hidden = !sacables.length;
  };
  // en las bebidas: el modelo depende del tamaño y del sabor
  const modeloSuelta = () => D.base + (D.zero ? 'z' : '');
  const tituloSuelta = () => { const c = tarjetaBebida(actual), t = c ? titulo(c) : actual; return D.zero ? t.replace(/coca[- ]cola/i, '$& Zero') : t; };
  const pintarSabor = () => ficha.querySelectorAll('.ficha-sabor .ficha-chip').forEach(c => c.setAttribute('aria-pressed', String((c.dataset.sab === 'Zero') === !!(D && D.zero))));
  // «Ver foto» tiene que mostrar lo que está elegido: la de la tarjeta o, si es Zero, la de la botella Zero
  const fotoSuelta = () => {
    const caja = tarjetaBebida(actual);
    if (caja) ponerFoto(caja);
    if (D.zero) {
      if (espera) { espera.disconnect(); espera = null; }
      foto.src = `./coca-zero-${D.base === 'coca15' ? '15' : '600'}.webp`; foto.alt = `Foto de ${tituloSuelta()}`;
    }
    modo(escena.dataset.modo);
  };
  const elegirSabor = sabor => {
    if (!D || (sabor === 'Zero') === D.zero) return;
    D.zero = sabor === 'Zero'; D.modelo = modeloSuelta();
    en('#fichaTitulo').textContent = tituloSuelta();
    pintarSabor(); fotoSuelta();
    if (visor) { if (escena.dataset.modo === 'foto') modo('3d'); visor.poner(capas()); }
  };
  const capas = () => F ? capasPapas() : D ? [{ id: D.modelo, tipo: D.modelo, nombre: actual }] : P ? capasPizza() : M ? capasMila() : capasDe(rec, sinElegidos(), extrasElegidos());
  const papasCon = () => { if (M && visor && visor.papasCon) visor.papasCon(extrasElegidos().includes(MEJORA_PAPAS)); };
  // los gustos que se cobran (los incluidos en la promo no): [{ x: renglón del carrito, i: en cuál pizzeta }]
  const gustosPagos = () => P.gustos.slice(0, P.pizzetas).flatMap((lista, i) => lista.slice(i ? 0 : P.incluidos).map(g => ({ x: GUSTO_PREFIJO + g, i })));
  const loPagado = () => P ? gustosPagos().map(g => g.x) : extrasElegidos();
  const faltaBebida = () => !elegida && ops.some(([, prod]) => !sinStock(prod));
  const modeloElegido = () => { const o = ops.find(x => x[0] === elegida); return o ? o[2] : ''; };
  const ponerBebida = () => { if (visor && visor.bebida) visor.bebida(modeloElegido()); };

  const pintarGustos = () => {
    const lista = P.gustos[P.cual], libres = P.cual ? 0 : P.incluidos;
    ficha.querySelectorAll('.ficha-extras .ficha-chip').forEach(c => {
      const k = lista.indexOf(c.dataset.v), incluido = k >= 0 ? k < libres : lista.length < libres;
      c.setAttribute('aria-pressed', String(k >= 0));
      c.querySelector('b').textContent = incluido ? 'incluido' : `+${money(PRECIO_GUSTO)}`;
    });
    const quedan = libres - lista.length;
    en('.ficha-extras legend small').textContent = libres
      ? (quedan > 0 ? `te queda${quedan === 1 ? '' : 'n'} ${quedan} incluido${quedan === 1 ? '' : 's'}` : `${libres} incluidos ✓ · los demás +${money(PRECIO_GUSTO)}`)
      : `${money(PRECIO_GUSTO)} c/u${P.pizzetas > 1 ? ` · para la ${P.cual + 1}ª` : ''}`;
    ficha.querySelectorAll('.ficha-cuales .ficha-chip').forEach(c => {
      const i = +c.dataset.pz, n = P.gustos[i].length;
      c.setAttribute('aria-pressed', String(i === P.cual));
      c.querySelector('b').textContent = n ? `${n} gusto${n === 1 ? '' : 's'}` : 'sin gustos';
    });
  };
  const pintarBebida = () => ficha.querySelectorAll('.ficha-bebida .ficha-chip').forEach(c => {
    const prod = ops.find(b => b[0] === c.dataset.beb)[1], no = sinStock(prod);
    if (no && elegida === c.dataset.beb) { elegida = ''; ponerBebida(); }
    c.disabled = no; c.querySelector('b').textContent = no ? 'agotada' : '';
    c.setAttribute('aria-pressed', String(elegida === c.dataset.beb));
  });
  // bebida suelta: los tamaños que hay en la carta, con su precio; al tocar uno cambia el 3D, el precio y lo que se agrega
  const tarjetaBebida = prod => [...document.querySelectorAll('#drinksGrid .menu-card')].find(c => nombreDe(c) === prod && !c.closest('[hidden]'));
  const pintarTamanos = () => ficha.querySelectorAll('.ficha-tamano .ficha-chip').forEach(c => {
    const prod = c.dataset.tam, no = sinStock(prod);
    c.querySelector('b').textContent = no ? 'agotada' : money(PRICE[prod]);
    c.setAttribute('aria-pressed', String(prod === actual));
  });
  const tarjetaPapas = prod => [...document.querySelectorAll('#minutasGrid .menu-card')].find(c => nombreDe(c) === prod && !c.closest('[hidden]'));
  const elegirTamano = prod => {                                        // bebidas: el tamaño; papas: solas o con cheddar y bacon
    const t = F ? F.versiones.find(x => x[1] === prod) : D.tamanos.find(x => x[1] === prod), caja = F ? tarjetaPapas(prod) : tarjetaBebida(prod);
    if (!t || !caja || prod === actual) return;
    actual = prod;
    if (D) { D.base = t[2]; D.modelo = modeloSuelta(); }
    en('#fichaTitulo').textContent = D ? tituloSuelta() : titulo(caja);
    en('.ficha-cab .price-tag').textContent = money(PRICE[actual]);
    if (F) { pintarTrae(); ponerFoto(caja); modo(escena.dataset.modo); } else fotoSuelta();
    pintarTamanos(); pintarTotal();
    if (visor) { if (escena.dataset.modo === 'foto') modo('3d'); visor.poner(capas()); }
  };

  const pintarTotal = () => {
    en('.paso b').textContent = q;
    const t = q * (PRICE[actual] + loPagado().reduce((s, x) => s + PRICE[x], 0)), no = sinStock(actual), b = en('.ficha-agregar');
    b.textContent = no ? 'Agotado por ahora' : faltaBebida() ? `Elegí la bebida · ${money(t)}` : `Agregar · ${money(t)}`;
    b.disabled = no;
  };
  const modo = m => {                                                  // 'cargando' | '3d' | 'foto'
    escena.dataset.modo = m;
    foto.hidden = m === '3d' || !foto.getAttribute('src');
    en('[data-f="foto"]').setAttribute('aria-pressed', String(m === 'foto'));
    en('[data-f="foto"]').textContent = m === 'foto' ? 'Ver en 3D' : 'Ver foto';
    en('[data-f="foto"]').hidden = fallo3d || !foto.getAttribute('src');
  };
  const sinTresD = () => { fallo3d = true; if (visor) { visor.destruir(); visor = null; } modo('foto'); escena.classList.add('sin-3d'); };

  let bajada = null;
  const bajar3D = () => window.Z18Burger3D ? Promise.resolve() : bajada || (bajada = new Promise((si, no) => {
    const s = document.createElement('script'); s.src = 'burger3d.js';
    s.onload = () => window.Z18Burger3D ? si() : no(new Error('burger3d.js vacío'));
    s.onerror = () => { s.remove(); bajada = null; no(new Error('no se pudo bajar burger3d.js')); };
    document.head.append(s);
  }));
  const armar = async () => {
    const mio = ++turno;
    try {
      await bajar3D();
      if (mio !== turno || !ficha.open) return;                        // se cerró (o se abrió otra) mientras bajaba
      await new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));   // que la ventana ya se vea antes de armar las formas
      if (mio !== turno || !ficha.open) return;
      visor = window.Z18Burger3D.crear(caja3d, { quieto: quieto(), alPerder: sinTresD, pizza: !!P, papel: P ? papelDe() : undefined, mila: M ? { para: M.para, dip: M.dip } : null, bebida: !!D, papas: F ? F.forma : '', guarnicion: !F && !!actual && ops.length > 0 && !P });
      visor.poner(capas()); papasCon(); ponerBebida();
      if (escena.dataset.modo !== 'foto') modo('3d');
    } catch (e) {
      console.warn('Z18 · sin 3D:', e && e.message);
      if (mio === turno && ficha.open) sinTresD();
    }
  };

  const chip = (v, texto, precio, puesto) => {
    const b = document.createElement('button'), s = document.createElement('span');
    b.type = 'button'; b.className = 'ficha-chip'; b.dataset.v = v; b.setAttribute('aria-pressed', String(puesto)); s.textContent = texto; b.append(s);
    if (precio) { const p = document.createElement('b'); p.textContent = `+${money(precio)}`; b.append(p); }
    return b;
  };
  // la foto de la tarjeta; si todavía no llegó (carga perezosa), se pide ya y entra cuando llegue
  const ponerFoto = caja => {
    const img = caja.querySelector('.photo img'), de = actual;
    const tomarFoto = () => { const s = img ? img.getAttribute('src') || '' : ''; if (!s || s.startsWith('data:image/gif')) return false; foto.src = s; return true; };
    foto.removeAttribute('src');
    foto.alt = `Foto de ${titulo(caja)}`;
    if (espera) { espera.disconnect(); espera = null; }
    if (!tomarFoto() && img) {
      // se mira el src y no el «load»: una foto perezosa fuera de la pantalla recibe su src pero no se carga
      espera = new MutationObserver(() => { if (actual === de && ficha.open && tomarFoto()) { espera.disconnect(); espera = null; modo(escena.dataset.modo); } });
      espera.observe(img, { attributes: true, attributeFilter: ['src'] });
      const s = img.getAttribute('src') || '';
      if (s.includes('#')) pedirFoto(s.split('#')[1], 'high');
    }
  };
  const abrir = d => {
    if (!ficha.showModal || ficha.open) return;
    actual = d.n; q = 1;
    P = d.promo ? { ...d.promo, ...recetaPizza(d.n, textoDe(d.base)), gustos: [[], []], cual: 0, papel: vez++ % 2 } : null;
    M = d.mila ? recetaMila(d.n, textoDe(d.base)) : null;
    D = d.suelta ? { base: d.suelta.modelo, modelo: d.suelta.modelo, zero: false, tamanos: d.suelta.tamanos.filter(([, prod]) => prod in PRICE && tarjetaBebida(prod)) } : null;
    ops = P ? P.bebidas : d.bebidas || []; elegida = P && P.puesta && ops[0] && !sinStock(ops[0][1]) ? ops[0][0] : '';
    F = d.papas ? { forma: d.papas, desc: `${titulo(d.base)} ${textoDe(d.base)}`,
      versiones: d.papas === 'vaso' ? PAPAS.filter(([, prod]) => prod in PRICE && tarjetaPapas(prod)) : [] } : null;
    rec = P || M || D || F ? null : receta(textoDe(d.base));
    ponerFoto(d.caja);
    en('#fichaTitulo').textContent = titulo(d.caja);
    en('.ficha-cab .price-tag').textContent = money(PRICE[actual]);
    en('.ficha-desc').textContent = d.caja === d.base ? textoDe(d.base) : `${textoDe(d.caja)}. La ${F ? 'salchipapa' : 'hamburguesa'}: ${textoDe(d.base)}`;
    caja3d.setAttribute('aria-label', `Modelo 3D ilustrativo de ${titulo(d.caja)}. Con las flechas se gira.`);
    en('.ficha-cargando').textContent = F ? { vaso: 'Armando tus papas…', bandeja: 'Armando tu salchipapa…', nuggets: 'Armando tus nuggets…' }[F.forma] : `Armando tu ${P ? 'pizzeta' : M ? 'milanesa' : D ? 'bebida' : 'hamburguesa'}…`;
    const sacables = D || F ? [] : P ? P.trae.map(g => ({ nombre: g })) : M ? M.trae.map(([, nombre]) => ({ nombre })).reverse() : rec.hay.slice().sort((a, b) => b.orden - a.orden);
    en('.ficha-trae > div').replaceChildren(...sacables.map(i => chip(i.nombre, i.nombre, 0, true)));
    en('.ficha-trae').hidden = !sacables.length;
    if (F) pintarTrae();
    // a la milanesa se le pueden mejorar las papas (no se ofrece si las de cheddar están agotadas); los extras son de las hamburguesas
    const extras = D || F ? [] : M ? (sinStock('Papas con cheddar y bacon') ? [] : [MEJORA_PAPAS])
      : P ? MENU.gustos.filter(g => GUSTO_PREFIJO + g in PRICE)
      : [...document.querySelectorAll('#extrasList [data-add]')].filter(b => !b.closest('[hidden]'))
        .map(b => decodeURIComponent(b.dataset.add)).filter(x => x in PRICE && !sinStock(x));
    en('.ficha-extras > div').replaceChildren(...extras.map(x => chip(x, x === MEJORA_PAPAS ? 'Con cheddar y bacon' : x, P ? PRECIO_GUSTO : PRICE[x], false)));
    en('.ficha-extras').hidden = !extras.length;
    en('.ficha-extras legend').firstChild.textContent = P ? 'Gustos ' : M ? 'Las papas ' : 'Sumale ';
    en('.ficha-extras legend small').textContent = M ? (M.para > 1 ? 'para las dos porciones' : 'mejoralas') : 'caen arriba';
    const opcion = (dato, v, texto) => { const c = chip(v, texto, 0, false), b = document.createElement('b'); c.classList.add('ficha-opcion'); delete c.dataset.v; c.dataset[dato] = v; c.append(b); return c; };
    en('.ficha-cuales > div').replaceChildren(...(P && P.pizzetas > 1 ? [opcion('pz', '0', '1ª pizzeta'), opcion('pz', '1', '2ª pizzeta')] : []));
    en('.ficha-cuales').hidden = !(P && P.pizzetas > 1);
    en('.ficha-bebida > div').replaceChildren(...ops.map(([b]) => opcion('beb', b, b)));
    en('.ficha-bebida').hidden = !ops.length;
    // en los combos la bebida va primero (hay que elegirla); en la Dupla, después de armar las pizzetas
    if (ops.length && !P) en('.ficha-trae').before(en('.ficha-bebida')); else en('.ficha-nota').before(en('.ficha-bebida'));
    const versiones = D ? D.tamanos : F ? F.versiones : [];
    en('.ficha-tamano > div').replaceChildren(...(versiones.length > 1 ? versiones.map(([texto, prod]) => opcion('tam', prod, texto)) : []));
    en('.ficha-tamano').hidden = !(versiones.length > 1);
    en('.ficha-tamano legend').firstChild.textContent = F ? '¿Cómo las querés? ' : 'Tamaño ';
    const conZero = !!D && /coca/i.test(d.n);                            // las Coca: común o Zero (mismo precio)
    en('.ficha-sabor > div').replaceChildren(...(conZero ? ['Común', 'Zero'].map(x => opcion('sab', x, x)) : []));
    en('.ficha-sabor').hidden = !conZero;
    if (P) pintarGustos();
    pintarBebida(); pintarTamanos(); pintarSabor();
    en('.ficha-pista').textContent = D ? 'Arrastrá para moverla' : F && F.forma !== 'bandeja' ? (F.forma === 'vaso' ? 'Arrastrá para girarlas' : 'Arrastrá para girarlos') : 'Arrastrá para girarla';
    en('.ficha-aviso').textContent = D && CON_FOTO.includes(D.modelo) ? 'Foto del producto' : 'Modelo ilustrativo';
    en('.ficha-nota').hidden = !!D;
    en('[data-f="capas"]').hidden = !!D || !!(F && F.forma !== 'bandeja');
    en('.ficha-desc').hidden = !en('.ficha-desc').textContent;
    en('.ficha-nota input').value = '';
    en('.ficha-nota input').placeholder = F ? (F.forma === 'nuggets' ? 'Ej.: bien crocantes' : 'Ej.: bien crocantes, sin sal') : P ? 'Ej.: bien cocida, cortada en 8' : M ? 'Ej.: bien cocida, las papas sin sal' : 'Ej.: la carne bien cocida';
    escena.classList.remove('separada', 'sin-3d', 'tocada');
    escena.classList.toggle('pizza', !!(P || M || (F && F.forma !== 'vaso')));
    en('[data-f="capas"]').setAttribute('aria-pressed', 'false');
    en('[data-f="capas"]').textContent = 'Separar capas';
    fallo3d = false;
    modo('cargando');
    pintarTotal();
    ficha.showModal();
    en('.ficha-scroll').scrollTop = 0; en('.ficha-caja').scrollTop = 0;
    document.body.style.overflow = 'hidden';
    armar();
  };
  ficha.addEventListener('close', () => { turno++; if (espera) { espera.disconnect(); espera = null; } if (visor) { visor.destruir(); visor = null; } document.body.style.overflow = ''; });
  ficha.addEventListener('click', e => {
    if (e.target === ficha) return ficha.close();                     // toque fuera de la ficha
    const c = e.target.closest('.ficha-chip');
    if (c) {
      vibrate(30);
      if (c.dataset.tam) return elegirTamano(c.dataset.tam);
      if (c.dataset.sab) return elegirSabor(c.dataset.sab);
      if (c.dataset.beb) {
        elegida = c.dataset.beb; pintarBebida();
        if (visor) {
          if (escena.dataset.modo === 'foto') modo('3d');
          if (escena.classList.contains('separada')) en('[data-f="capas"]').click();   // la bebida se ve con todo junto
          ponerBebida();
        }
        en('.ficha-bebida').classList.remove('falta');
        return pintarTotal();
      }
      if (c.dataset.pz) { P.cual = +c.dataset.pz; pintarGustos(); }
      else if (P && c.closest('.ficha-extras')) {
        const lista = P.gustos[P.cual], k = lista.indexOf(c.dataset.v);
        if (k < 0) lista.push(c.dataset.v); else lista.splice(k, 1);
        pintarGustos();
      } else c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true'));
      pintarTotal();
      if (visor) { if (escena.dataset.modo === 'foto') modo('3d'); if (P && visor.papel) visor.papel(papelDe()); visor.poner(capas()); papasCon(); }
      if (M && c.dataset.v === MEJORA_PAPAS && escena.classList.contains('separada')) en('[data-f="capas"]').click();   // las papas solo se ven con el plato junto
      return;
    }
    const b = e.target.closest('[data-f]');
    if (!b) return;
    const que = b.dataset.f;
    if (que === 'cerrar') return ficha.close();
    if (que === 'menos' || que === 'mas') { q = Math.min(9, Math.max(1, q + (que === 'mas' ? 1 : -1))); return pintarTotal(); }
    if (que === 'capas') {
      const si = !escena.classList.contains('separada');
      escena.classList.toggle('separada', si); b.setAttribute('aria-pressed', String(si)); b.textContent = si ? 'Juntar capas' : 'Separar capas';
      if (visor) { if (escena.dataset.modo === 'foto') modo('3d'); visor.separar(si); }
      return;
    }
    if (que === 'foto') return modo(escena.dataset.modo === 'foto' ? (visor ? '3d' : 'cargando') : 'foto');
    if (sinStock(actual)) return;
    if (faltaBebida()) {                                             // la promo necesita saber la bebida: se lleva a la persona hasta ahí
      const g = en('.ficha-bebida');
      g.classList.remove('falta'); void g.offsetWidth; g.classList.add('falta');
      return g.scrollIntoView({ block: 'center', behavior: quieto() ? 'auto' : 'smooth' });
    }
    const pagas = P ? gustosPagos() : extrasElegidos().filter(x => !sinStock(x)).map(x => ({ x, i: 0 }));
    const sin = sinElegidos(), nota = en('.ficha-nota input').value.replace(/\s+/g, ' ').trim();
    const incluye = P ? P.gustos[0].slice(0, P.incluidos) : [], faltan = P ? P.incluidos - incluye.length : 0, bebida = D && D.zero ? 'Zero' : P && P.puesta && elegida === ops[0][0] ? '' : elegida;
    const aSuManera = pagas.length || sin.length || incluye.length;
    cart[actual] = (cart[actual] || 0) + q;
    pagas.forEach(({ x }) => { cart[x] = (cart[x] || 0) + q; });
    if (aSuManera || nota || faltan || bebida) for (let k = 0; k < q; k++) {
      detalles.push({ base: actual, extras: pagas.map(g => g.x), en: pagas.map(g => g.i), sin: [...sin], nota, pz: P ? P.pizzetas : 0, incluye: [...incluye], faltan, bebida });
    }
    ficha.close();
    vibrate(); renderCart();
    toast(`Agregado: ${q > 1 ? q + ' x ' : ''}${actual}${D && D.zero ? ' (Zero)' : ''}${aSuManera ? ' a tu manera' : ''}`);
    const cb = $('cartBtn'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
  });
  caja3d.addEventListener('pointerdown', () => escena.classList.add('tocada'));
  caja3d.addEventListener('keydown', e => { if (visor && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); visor.girar(e.key === 'ArrowLeft' ? -.35 : .35); } });

  // el botón sobre la foto (también abren la ficha la foto y el nombre)
  const cubo = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 2.3L18.2 7.7 12 11.2 5.8 7.7 12 4.3ZM5 9.4l6 3.4v6.7l-6-3.4V9.4Zm8 10.1v-6.7l6-3.4v6.7l-6 3.4Z"/></svg>';
  const ponerBotones = () => document.querySelectorAll(GRILLAS).forEach(caja => {
    const f = caja.querySelector('.photo');
    if (!f || f.querySelector('.ficha-abrir') || !datos(caja)) return;
    caja.classList.add('con-ficha');
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'ficha-abrir'; b.innerHTML = `${cubo}<span>Ver en 3D</span>`;
    b.setAttribute('aria-label', `Ver en 3D${caja.closest('#drinksGrid') ? '' : ' y armar a tu gusto'}: ${nombreDe(caja)}`);
    f.append(b);
  });
  document.addEventListener('click', e => {
    const t = e.target.closest('.ficha-abrir, .con-ficha .photo, .con-ficha h3');
    const d = t && datos(t.closest(GRILLAS));
    if (!d) return;
    abrir(d);
    if (d.suelta && d.caja.dataset.sabor === 'Zero') elegirSabor('Zero');      // la tarjeta ya estaba en Zero
  });
  ponerBotones();
  // si el local marca algo agotado con la ficha abierta, ese extra desaparece (del 3D y del precio)
  document.addEventListener('z18:stock', () => setTimeout(() => {
    ponerBotones();
    if (!ficha.open) return;
    pintarBebida(); pintarTamanos();
    if (!P) ficha.querySelectorAll('.ficha-extras .ficha-chip').forEach(b => {
      if (!sinStock(b.dataset.v)) return;
      const puesto = b.getAttribute('aria-pressed') === 'true';
      b.remove();
      if (puesto && visor) { visor.poner(capas()); papasCon(); }
    });
    pintarTotal();
  }, 0));
  window.Z18Ficha = { abrir: n => { const c = [...document.querySelectorAll(GRILLAS)].find(x => nombreDe(x) === n), d = c && datos(c); if (d) abrir(d); }, visor: () => visor, receta, capasDe, recetaPizza, pizza: () => P, recetaMila, mila: () => M };
})();

/* ═══ SEGUIMIENTO DEL PEDIDO ═══
   Muestra el estado que el local marca en el panel de cocina (pedidos/{id}). Solo aparece si se puede leer: sin la regla nueva de Firestore,
   sin conexión o sin cocina.js no se muestra nada y el pedido por WhatsApp sigue igual. Se guarda en este celular (z18_seguimiento). */
const SEG_KEY = 'z18_seguimiento', SEG_VIDA_MS = 4 * 3600e3, SEG_FIN_MS = 30 * 60e3;
const SEG_PASOS = [['pendiente', 'Recibido'], ['preparando', 'En preparación'], ['listo', 'En camino'], ['entregado', 'Entregado']];
const SEG_AVISO = { preparando: 'está en preparación 👨‍🍳', listo: 'va en camino 🛵', entregado: 'fue entregado ✅', cancelado: 'fue cancelado. Consultanos por WhatsApp.' };
let seg = null, segCorte = null, segTimer = null, segVisible = false;
const segVigente = s => !!s && Date.now() - s.t < SEG_VIDA_MS && (!s.fin || Date.now() - s.fin < SEG_FIN_MS);
const segGuardar = () => { try { if (seg) localStorage.setItem(SEG_KEY, JSON.stringify(seg)); else localStorage.removeItem(SEG_KEY); } catch (e) {} };
function pintarSeguimiento() {
  const caja = $('seguimiento');
  if (!caja) return;
  clearTimeout(segTimer);
  if (seg && !segVigente(seg)) return dejarSeguimiento();
  const ver = segVisible && !!seg && !!seg.estado;
  caja.hidden = !ver; $('segCarrito').hidden = !ver;
  if (!ver) return;
  const i = SEG_PASOS.findIndex(p => p[0] === seg.estado), cancelado = seg.estado === 'cancelado';
  const nombre = cancelado ? 'Cancelado' : (SEG_PASOS[i] || SEG_PASOS[0])[1];
  caja.dataset.estado = seg.estado;
  $('segRef').textContent = `N° ${seg.ref}`;
  if ($('segEstado').textContent !== nombre) $('segEstado').textContent = nombre;
  $('segPasos').hidden = cancelado;
  $('segPasos').innerHTML = SEG_PASOS.map(([, t], k) => `<li class="${k < i || seg.estado === 'entregado' ? 'hecho' : k === i ? 'ahora' : ''}"${k === i ? ' aria-current="step"' : ''}><span>${t}</span></li>`).join('');
  $('segNota').textContent = cancelado ? 'Si tenés dudas, escribinos por WhatsApp.' : seg.estado === 'pendiente' ? 'Si todavía no mandaste el mensaje de WhatsApp, envialo para confirmar.' : '';
  $('segCarrito').textContent = `🛵 Pedido N° ${seg.ref}: ${nombre}`;
  segTimer = alCabo(pintarSeguimiento, Math.min(seg.t + SEG_VIDA_MS, seg.fin ? seg.fin + SEG_FIN_MS : Infinity) - Date.now());
}
function dejarSeguimiento() {
  if (segCorte) segCorte();
  segCorte = null; seg = null; segVisible = false; clearTimeout(segTimer);
  segGuardar();
  if ($('seguimiento')) { $('seguimiento').hidden = true; $('segCarrito').hidden = true; }
}
function seguirPedido() {
  if (segCorte) segCorte();
  segCorte = null;
  if (!seg || !$('seguimiento') || !window.Z18Cocina || !window.Z18Cocina.seguir) return;
  const id = seg.id;
  segCorte = window.Z18Cocina.seguir(id, estado => {
    if (!seg || seg.id !== id) return;
    if (!SEG_PASOS.some(p => p[0] === estado) && estado !== 'cancelado') { segVisible = false; return pintarSeguimiento(); }
    const antes = seg.estado;
    seg.estado = estado; segVisible = true;
    if (estado === 'entregado' || estado === 'cancelado') seg.fin = seg.fin || Date.now(); else delete seg.fin;
    segGuardar();
    pintarSeguimiento();
    if (antes && antes !== estado && SEG_AVISO[estado]) { toast(`Tu pedido N° ${seg.ref} ${SEG_AVISO[estado]}`, 4500); vibrate(120); }
  });
}
function empezarSeguimiento() {
  const u = window.Z18Cocina && window.Z18Cocina.ultimo && window.Z18Cocina.ultimo();
  if (!u) return;
  u.envio.then(r => {
    if (!r || !r.ok) return;
    if (seg && seg.id === u.id) return;                  // el mismo pedido reenviado: ya se está siguiendo
    seg = { id: u.id, ref: u.ref, t: Date.now() }; segVisible = false;
    segGuardar(); pintarSeguimiento(); seguirPedido();
  });
}
if ($('seguimiento')) {
  $('segCerrar').onclick = dejarSeguimiento;
  $('segCarrito').onclick = () => { setCart(false); $('seguimiento').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' }); };
  try {
    const g = JSON.parse(localStorage.getItem(SEG_KEY));
    if (g && typeof g.id === 'string' && /^[A-Z2-9]{16,40}$/.test(g.id) && typeof g.ref === 'string' && typeof g.t === 'number' && segVigente(g)) {
      seg = g;
      if (window.Z18Cocina) seguirPedido(); else addEventListener('DOMContentLoaded', seguirPedido, { once: true });   // cocina.js va con «defer»: se carga después de app.js
    }
    else if (g) segGuardar();
  } catch (e) {}
}

/* ═══ COMÚN O ZERO en la tarjeta de las Coca (mismo precio): cambia la foto, la consulta por WhatsApp y lo que se agrega al carrito ═══ */
const pintarSaborTarjeta = caja => {
  const zero = caja.dataset.sabor === 'Zero', n = decodeURIComponent(caja.querySelector('[data-add]').dataset.add), foto = caja.querySelector('.photo');
  caja.querySelectorAll('.sabor-card button').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.sab === 'Zero') === zero)));
  let z = foto.querySelector('.foto-zero');
  if (zero && !z) {
    z = document.createElement('img'); z.className = 'foto-zero'; z.alt = n.replace('Coca-Cola', 'Coca-Cola Zero');
    z.onerror = () => z.remove();                       // si la foto de la Zero no está subida, queda la de siempre
    z.src = `./coca-zero-${/600/.test(n) ? '600' : '15'}.webp`;
    const comun = foto.querySelector('img');
    if (comun) comun.after(z); else foto.prepend(z);
  } else if (!zero && z) z.remove();
  const consulta = caja.querySelector('a[href^="https://wa.me/"]');
  if (consulta) consulta.href = wa(`${zero ? n.replace('Coca-Cola', 'Coca-Cola Zero') : n} (${money(PRICE[n])})`);
};
const ponerSabores = () => document.querySelectorAll('#drinksGrid .menu-card').forEach(caja => {
  const b = caja.querySelector('[data-add]'), n = b ? decodeURIComponent(b.dataset.add) : '';
  if (!/^Coca-Cola (600 ml|1\.5 L)$/.test(n) || caja.querySelector('.sabor-card')) return;
  const g = document.createElement('div');
  g.className = 'sabor-card'; g.setAttribute('role', 'group'); g.setAttribute('aria-label', `Sabor de la ${n}`);
  g.innerHTML = ['Común', 'Zero'].map(x => `<button type="button" data-sab="${x}" aria-pressed="${x === 'Común'}">${x}</button>`).join('');
  g.addEventListener('click', e => {
    const x = e.target.closest('button');
    if (!x) return;
    vibrate(); caja.dataset.sabor = x.dataset.sab; pintarSaborTarjeta(caja);
  });
  caja.querySelector('[data-add]').parentElement.before(g);
});
ponerSabores();
document.addEventListener('z18:carta', () => document.querySelectorAll('#drinksGrid .menu-card[data-sabor]').forEach(pintarSaborTarjeta));   // un cambio de precio rehace el enlace
