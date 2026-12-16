'use strict';
/* ═══════════════════════ Z18 · PANTALLA DE COCINA (KDS) · admin.html + admin.css + admin.js ═══════════════════════
   Muestra EN VIVO los pedidos que los clientes mandan por WhatsApp desde la web (colección «pedidos» de Firestore) y deja cambiarles el estado con un toque:
       Pendiente  →  En preparación  →  Listo / En camino  →  Entregado        (y «Cancelar» mientras no esté entregado; cada paso se puede deshacer)
   Cuando entra un pedido nuevo suena una alerta (Web Audio) que se repite hasta que alguien lo toca o la silencia. Cada tarjeta trae un botón para abrir el chat de WhatsApp del cliente.
   Con el botón «Códigos» se crean, buscan y anulan los códigos de Puntos Z (colección «codigos_puntos»), y las tarjetas de pedidos listos o entregados traen «Puntos Z +N»: crea el código de ese pedido ($25 = 1 punto) y lo deja listo para mandar por WhatsApp.

   QUIÉN ENTRA: solo el personal. Hace falta una cuenta de correo y contraseña (Firebase Authentication) Y un documento  staff/{UID de esa cuenta}  en Firestore.
   Las reglas de firestore.rules son las que mandan: aunque alguien copie esta página, sin ese documento Firestore no le deja ver ni cambiar un solo pedido.

   CÓMO DEJARLO FUNCIONANDO (una sola vez; el detalle paso a paso, con ejemplos, está en el LEEME de la entrega):
     1) Firestore → Reglas: pegá el bloque de reglas-cocina-bloque.txt DENTRO de tus reglas (junto a las de siempre) y publicá. Hacelo ANTES de subir los archivos.
     2) Authentication → Sign-in method: habilitá «Anónimo» (los clientes sin cuenta también mandan pedidos) y confirmá que «Correo electrónico/contraseña» está habilitado.
     3) Authentication → Users → «Agregar usuario»: el correo y la contraseña del personal de cocina. Copiá el «UID» de esa cuenta.
     4) Firestore → colección «staff» → «Agregar documento» con ID = ese UID (un campo cualquiera, por ejemplo rol: "cocina").
     5) Subí admin.html, admin.css, admin.js y cocina.js (lo que manda los pedidos desde la web) a la raíz del repositorio, junto a index.html, y abrí  https://z18-web.vercel.app/admin.html
     6) Para probar sin tocar el checkout: abrí prueba-cocina.html y tocá «Mandar pedido de prueba».

   CUIDADO CON LAS LECTURAS (Firestore cobra por documento leído; el plan gratis trae 50.000 por día):
     · Hay UNA sola escucha (onSnapshot), limitada a los pedidos de las últimas VENTANA_HORAS horas y a MAX_PEDIDOS documentos: nunca se baja toda la colección.
     · Después de la carga inicial, Firestore solo manda los pedidos que cambian o llegan (1 lectura por cambio). Un día de 100 pedidos ≈ unas 600 lecturas.
     · La escucha se renueva cada RENOVAR_ESCUCHA_MS para que la ventana no se vaya corriendo si la tablet queda prendida días.
   Seguridad de lo que se dibuja: todo lo que escribe un cliente (nombre, dirección, notas, productos) se muestra con textContent; esta página no usa innerHTML. */

// ───────────────────────── 1) Configuración ─────────────────────────
const FIREBASE_VERSION = '12.19.0';                  // la MISMA que app.js (firebase-app, firebase-auth y firebase-firestore siempre juntas)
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
const VENTANA_HORAS = 16;                            // se escuchan los pedidos de las últimas 16 horas (un turno completo)
const MAX_PEDIDOS = 150;                             // y nunca más de 150 documentos
const RENOVAR_ESCUCHA_MS = 12 * 3600e3;              // la escucha se vuelve a armar cada 12 h (así la ventana de 16 h no se desplaza)
const REPETIR_ALERTA_MS = 7000;                      // mientras haya pedidos sin ver, la alerta suena cada 7 segundos
const ENTREGADOS_VISIBLES = 25;                      // de los entregados solo se dibujan los 25 más nuevos (el contador muestra el total)
const ESPERA_TOQUE_MS = 700;                         // después de tocar un botón, esa tarjeta ignora otros toques por este tiempo (anti doble toque)
const ZONA = 'America/Montevideo';

// Estados (los mismos que valida firestore.rules → transicionOk): cada pedido solo puede hacer estos pasos
const ESTADOS = ['pendiente', 'preparando', 'listo', 'entregado', 'cancelado'];
const SIGUIENTE = { pendiente: 'preparando', preparando: 'listo', listo: 'entregado' };
const ATRAS = { preparando: 'pendiente', listo: 'preparando', entregado: 'listo', cancelado: 'pendiente' };
const PUEDE_CANCELAR = ['pendiente', 'preparando', 'listo'];
const NOMBRE_ESTADO = { pendiente: 'Pendiente', preparando: 'En preparación', listo: 'Listo', entregado: 'Entregado', cancelado: 'Cancelado' };
const COLUMNA = { pendiente: 'lPendiente', preparando: 'lPreparando', listo: 'lListo', entregado: 'lEntregado', cancelado: 'lCancelado' };

// ───────────────────────── 2) Utilidades de pantalla (sin innerHTML) ─────────────────────────
const $ = id => document.getElementById(id);
const el = (tag, props, ...hijos) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'dataset') Object.assign(e.dataset, v);
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : String(v));
  }
  hijos.flat().forEach(h => { if (h !== null && h !== undefined && h !== false) e.append(h.nodeType ? h : document.createTextNode(String(h))); });
  return e;
};
const SVG = 'http://www.w3.org/2000/svg';
const ico = nombre => {                              // íconos del sprite que build.py arma dentro de admin.html (símbolos «i-…»)
  const s = document.createElementNS(SVG, 'svg'), u = document.createElementNS(SVG, 'use');
  s.setAttribute('class', 'ico'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false');
  u.setAttribute('href', '#i-' + nombre); s.append(u);
  return s;
};
const VISTAS = ['vCargando', 'vLogin', 'vSinPermiso', 'vTablero'];
const mostrar = vista => VISTAS.forEach(v => { $(v).hidden = v !== vista; });
const avisar = (texto, mal = false) => {             // aviso breve abajo de la pantalla
  const a = el('p', { class: 'aviso' + (mal ? ' mal' : '') }, texto);
  $('avisos').append(a); setTimeout(() => a.remove(), mal ? 6000 : 3000);
  while ($('avisos').children.length > 3) $('avisos').firstChild.remove();
};
const anunciar = texto => { $('anuncio').textContent = ''; setTimeout(() => { $('anuncio').textContent = texto; }, 60); };   // para lectores de pantalla
const hhmm = ms => new Date(ms).toLocaleTimeString('es-UY', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: ZONA });
const dinero = n => '$' + Math.round(n).toLocaleString('es-UY');
const minutos = ms => Math.max(0, Math.floor((Date.now() - ms) / 60000));
const haceTexto = ms => { const m = minutos(ms); return m < 1 ? 'recién' : m < 60 ? `hace ${m} min` : `hace ${Math.floor(m / 60)} h ${m % 60} min`; };
// ¿Hace cuánto está así el pedido? Pasado cierto tiempo se pinta de atención (ámbar) y de urgente (rojo)
const UMBRAL = { pendiente: [5, 10], preparando: [20, 35], listo: [15, 30] };
const urgencia = o => { const u = UMBRAL[o.estado]; if (!u) return ''; const m = minutos(o.creado); return m >= u[1] ? 'urgente' : m >= u[0] ? 'atencion' : ''; };

// ───────────────────────── 3) Firebase ─────────────────────────
let fb = null;
const cargarFirebase = async () => {
  const [appLib, authLib, storeLib] = await Promise.all([import(FB_CDN + 'firebase-app.js'), import(FB_CDN + 'firebase-auth.js'), import(FB_CDN + 'firebase-firestore.js')]);
  const app = appLib.initializeApp(FIREBASE_CONFIG, 'cocina');       // app con nombre propio: la sesión del personal NO se mezcla con la de un cliente en el mismo navegador
  const auth = authLib.getAuth(app); auth.languageCode = 'es';
  const db = storeLib.initializeFirestore(app, { experimentalAutoDetectLongPolling: true });   // si el wifi de la cocina o un proxy corta las conexiones persistentes, pasa solo a long-polling
  return (fb = { auth, db, onAuthStateChanged: authLib.onAuthStateChanged, signInWithEmailAndPassword: authLib.signInWithEmailAndPassword, signOut: authLib.signOut,
                 doc: storeLib.doc, getDoc: storeLib.getDoc, getDocs: storeLib.getDocs, setDoc: storeLib.setDoc, updateDoc: storeLib.updateDoc, deleteDoc: storeLib.deleteDoc, collection: storeLib.collection, query: storeLib.query, where: storeLib.where,
                 orderBy: storeLib.orderBy, limit: storeLib.limit, onSnapshot: storeLib.onSnapshot, serverTimestamp: storeLib.serverTimestamp, arrayUnion: storeLib.arrayUnion, arrayRemove: storeLib.arrayRemove, deleteField: storeLib.deleteField, writeBatch: storeLib.writeBatch, Timestamp: storeLib.Timestamp });
};
const errorLogin = e => {
  switch ((e && e.code) || '') {
    case 'auth/invalid-credential': case 'auth/wrong-password': case 'auth/user-not-found': case 'auth/invalid-email': return 'Correo o contraseña incorrectos.';
    case 'auth/too-many-requests': return 'Demasiados intentos. Esperá un momento y probá de nuevo.';
    case 'auth/network-request-failed': return 'No hay conexión. Revisá internet e intentá de nuevo.';
    case 'auth/user-disabled': return 'Esta cuenta está deshabilitada.';
    case 'auth/operation-not-allowed': return 'El ingreso con correo y contraseña no está habilitado en Firebase (Authentication → Sign-in method).';
    default: console.error('[Z18 cocina] login:', e); return 'No pudimos entrar. Probá de nuevo.';
  }
};

// ───────────────────────── 4) Sesión del personal ─────────────────────────
let usuario = null, sesionSeq = 0, turnoActivo = false, esDueno = false;
const alCambiarSesion = async u => {
  const mia = ++sesionSeq;                           // si la sesión cambia mientras se verifica el permiso, la respuesta vieja se descarta
  pararTablero(); usuario = null; esDueno = false; turnoActivo = false; pedirSonido(false);
  if (!u) return mostrar('vLogin');
  $('cargandoTexto').textContent = 'Verificando tu cuenta…'; mostrar('vCargando');
  let personal = false, dueno = false;
  try { const sp = await fb.getDoc(fb.doc(fb.db, 'staff', u.uid)); personal = sp.exists(); dueno = personal && ((sp.data() || {}).rol === 'dueno'); }
  catch (e) {
    if (mia !== sesionSeq) return;
    console.error('[Z18 cocina] No se pudo verificar el permiso:', e);
    return sinPermiso(u, e && e.code === 'unavailable' ? 'No pudimos verificar el permiso: revisá la conexión y reintentá.' : 'No pudimos verificar el permiso (' + ((e && e.code) || 'error') + ').');
  }
  if (mia !== sesionSeq) return;
  if (!personal) return sinPermiso(u, '');
  usuario = u; esDueno = dueno;
  mostrar('vTablero'); iniciarTablero();
  if (sonidoListo()) entrarAlTurno(); else pedirSonido(true);      // el sonido tiene que activarse con un toque (obligatorio al entrar al turno)
};
let cuentaSinPermiso = null;
const sinPermiso = (u, mensaje) => { cuentaSinPermiso = u; $('spPedidoEstado').textContent = ''; $('spUid').textContent = u.uid; $('spError').textContent = mensaje; mostrar('vSinPermiso'); };

$('formLogin').addEventListener('submit', async e => {
  e.preventDefault();
  const email = $('lgEmail').value.trim(), pass = $('lgPass').value;
  if (!email || !pass) { $('lgError').textContent = 'Ingresá el correo y la contraseña.'; return; }
  const b = $('lgEntrar'); b.disabled = true; b.textContent = 'Entrando…'; $('lgError').textContent = '';
  try { await fb.signInWithEmailAndPassword(fb.auth, email, pass); $('lgPass').value = ''; }
  catch (err) { $('lgError').textContent = errorLogin(err); }
  finally { b.disabled = false; b.textContent = 'Entrar'; }
});
$('verClave').addEventListener('click', () => {
  const ver = $('lgPass').type === 'password';
  $('lgPass').type = ver ? 'text' : 'password';
  $('verClave').setAttribute('aria-pressed', String(ver)); $('verClave').setAttribute('aria-label', ver ? 'Ocultar la contraseña' : 'Mostrar la contraseña');
  $('verClave').firstElementChild.firstElementChild.setAttribute('href', ver ? '#i-eye-slash' : '#i-eye');
});
const cerrarSesion = () => { turnoActivo = false; fb.signOut(fb.auth).catch(e => console.error('[Z18 cocina] signOut:', e)); };
$('spSalir').addEventListener('click', cerrarSesion);
$('spReintentar').addEventListener('click', () => { if (fb.auth.currentUser) alCambiarSesion(fb.auth.currentUser); });
let saliendo = 0;                                    // «Salir» pide un segundo toque (evita cerrar la sesión sin querer en plena hora pico)
$('btnSalir').addEventListener('click', () => {
  const t = $('btnSalir').lastElementChild;
  if (!saliendo) { t.textContent = '¿Salir? Tocá otra vez'; saliendo = setTimeout(() => { saliendo = 0; t.textContent = 'Salir'; }, 4000); return; }
  clearTimeout(saliendo); saliendo = 0; t.textContent = 'Salir'; cerrarSesion();
});

// ───────────────────────── 5) Sonido y pantalla encendida ─────────────────────────
let audio = null, silenciado = false, sinAudio = false, timerAlerta = 0, candado = null;
const sonidoListo = () => !!audio && audio.state === 'running';
const nota = (frecuencia, inicio, duracion, volumen) => {
  const o = audio.createOscillator(), g = audio.createGain();
  o.type = 'triangle'; o.frequency.value = frecuencia;
  g.gain.setValueAtTime(0.0001, inicio); g.gain.exponentialRampToValueAtTime(volumen, inicio + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, inicio + duracion);
  o.connect(g); g.connect(audio.destination); o.start(inicio); o.stop(inicio + duracion + 0.05);
};
const sonar = () => {                                // «ding-ding-dong»: se oye bien por encima del ruido de la cocina
  if (!sonidoListo()) return;
  const t = audio.currentTime + 0.02;
  [[880, 0], [1318.5, .16], [1760, .32], [1318.5, .7], [1760, .86]].forEach(([f, dt]) => nota(f, t + dt, .42, .55));
};
const alertar = () => {                              // arranca o frena la alerta repetida según haya pedidos sin ver
  const debe = turnoActivo && sinVer.size > 0 && !silenciado && sonidoListo();
  if (debe && !timerAlerta) { sonar(); timerAlerta = setInterval(() => { if (sinVer.size && !silenciado && sonidoListo()) sonar(); else alertar(); }, REPETIR_ALERTA_MS); }
  if (!debe && timerAlerta) { clearInterval(timerAlerta); timerAlerta = 0; }
};
const pintarAvisosAudio = () => {
  $('avisoSilencio').hidden = !(turnoActivo && silenciado);
  $('avisoAudio').hidden = !(turnoActivo && !sinAudio && !sonidoListo());
};
const pedirPantallaEncendida = async () => {        // Wake Lock: la tablet no se apaga sola con el tablero abierto
  try { if ('wakeLock' in navigator && !candado) { candado = await navigator.wakeLock.request('screen'); candado.addEventListener('release', () => { candado = null; }); } } catch (e) { candado = null; }
};
const pedirSonido = ver => {                        // el cartel «Activar sonido» tapa el tablero y lo deja inerte (ni con el teclado se llega a las tarjetas)
  $('vSonido').hidden = !ver; $('vTablero').inert = ver;
  if (ver) { $('snSinAudio').hidden = true; $('continuarSinSonido').hidden = true; $('activarSonido').focus(); }
};
const entrarAlTurno = () => { turnoActivo = true; pedirSonido(false); pintarAvisosAudio(); alertar(); pedirPantallaEncendida(); };
$('activarSonido').addEventListener('click', async () => {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) throw new Error('Este navegador no tiene Web Audio');
    if (!audio) { audio = new AC(); audio.addEventListener('statechange', () => { pintarAvisosAudio(); alertar(); }); }
    await audio.resume();
    if (!sonidoListo()) throw new Error('El audio no arrancó (' + audio.state + ')');
    sonar();                                         // suena una vez para comprobar el volumen
  } catch (e) {
    console.warn('[Z18 cocina] Sin sonido:', e && e.message);
    $('snSinAudio').hidden = false; $('continuarSinSonido').hidden = false; return;
  }
  entrarAlTurno();
});
$('continuarSinSonido').addEventListener('click', () => { sinAudio = true; entrarAlTurno(); });
$('btnRearmar').addEventListener('click', async () => { try { await audio.resume(); sonar(); } catch (e) {} pintarAvisosAudio(); alertar(); });
$('btnSonido').addEventListener('click', () => {
  silenciado = !silenciado;
  $('btnSonido').setAttribute('aria-pressed', String(silenciado)); $('btnSonido').setAttribute('aria-label', silenciado ? 'Activar la alerta' : 'Silenciar la alerta');
  $('btnSonido').firstElementChild.firstElementChild.setAttribute('href', silenciado ? '#i-volume-xmark' : '#i-volume-high');
  pintarAvisosAudio(); alertar();
});
$('btnReactivar').addEventListener('click', () => { if (silenciado) $('btnSonido').click(); });
if (!document.documentElement.requestFullscreen) $('btnPantalla').hidden = true;
$('btnPantalla').addEventListener('click', () => { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch (e) {} });
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible' || !turnoActivo) return;
  if (audio && audio.state !== 'running') audio.resume().catch(() => {});
  pedirPantallaEncendida(); render(); actualizarEdades();
});

// ───────────────────────── 6) Pedidos en vivo ─────────────────────────
const pedidos = new Map();                           // id → pedido (ya normalizado)
const vistos = new Set();                            // ids que ya conocíamos (para saber cuáles son NUEVOS)
const sinVer = new Set();                            // pedidos nuevos que nadie tocó todavía: mientras haya alguno, suena la alerta
const enEspera = new Set();                          // ids con un cambio recién tocado (ignoran otros toques unos instantes)
const movidos = new Set();                           // ids que acaban de cambiar de columna (se resaltan un momento)
let sembrado = false, desuscribir = null, escuchaDesde = 0, escuchaSeq = 0, reintento = 0, reintentoN = 0, armado = null, armadoTimer = 0, estadoRed = 'conectando';
const tarjetas = new Map();                          // id → { el, firma }: una tarjeta no se vuelve a armar si no cambió nada

const aMs = t => (t && typeof t.toMillis === 'function' ? t.toMillis() : 0);
const normalizar = (id, d) => {                      // lo que viene de la base se trata como NO confiable: tipos y largos se fuerzan acá
  d = d || {};
  return {
    id, ref: id.slice(0, 4),
    estado: ESTADOS.includes(d.estado) ? d.estado : 'pendiente',
    nombre: String(d.nombre || 'Sin nombre').slice(0, 60),
    telefono: String(d.telefono || '').replace(/\D/g, '').slice(0, 15),
    tipo: d.tipoEntrega === 'retiro' ? 'retiro' : 'delivery',
    direccion: String(d.direccion || '').slice(0, 200),
    items: (Array.isArray(d.items) ? d.items : []).slice(0, 25).map(x => String(x).slice(0, 130)),
    notas: String(d.notas || '').slice(0, 500),
    total: Number.isFinite(d.total) ? d.total : 0,
    creado: aMs(d.createdAt) || (Number.isFinite(d.enviadoEn) ? d.enviadoEn : 0)
  };
};
const pintarRed = estado => {
  estadoRed = estado;
  const t = { conectando: 'Conectando…', vivo: 'En vivo', cache: 'Sin conexión', error: 'Con problemas' }[estado];
  $('conexion').dataset.estado = estado; $('conexionTexto').textContent = t;
  $('avisoRed').hidden = estado !== 'cache';
};
const escuchar = () => {
  if (desuscribir) { desuscribir(); desuscribir = null; }
  clearTimeout(reintento); $('avisoError').hidden = true;
  const mia = ++escuchaSeq;
  escuchaDesde = Date.now();
  const desde = fb.Timestamp.fromMillis(escuchaDesde - VENTANA_HORAS * 3600e3);
  const q = fb.query(fb.collection(fb.db, 'pedidos'), fb.where('createdAt', '>=', desde), fb.orderBy('createdAt', 'desc'), fb.limit(MAX_PEDIDOS));
  desuscribir = fb.onSnapshot(q, { includeMetadataChanges: true }, snap => { if (mia === escuchaSeq) alSnapshot(snap); }, e => { if (mia === escuchaSeq) alErrorEscucha(e); });
};
const alSnapshot = snap => {
  reintentoN = 0; $('avisoError').hidden = true;
  const deCache = snap.metadata.fromCache;
  pintarRed(deCache && !sembrado ? 'conectando' : deCache ? 'cache' : 'vivo');
  pedidos.clear();
  snap.docs.forEach(d => pedidos.set(d.id, normalizar(d.id, d.data({ serverTimestamps: 'estimate' }))));
  if (!sembrado) {
    if (!deCache) { pedidos.forEach((o, id) => vistos.add(id)); sembrado = true; }      // lo que ya estaba al abrir se ve, pero NO suena
  } else {
    const nuevos = [];
    pedidos.forEach((o, id) => { if (!vistos.has(id)) { vistos.add(id); if (o.estado === 'pendiente') { sinVer.add(id); nuevos.push(o); } } });
    if (nuevos.length) anunciar(nuevos.length === 1 ? `Pedido nuevo de ${nuevos[0].nombre}` : `${nuevos.length} pedidos nuevos`);
  }
  [...sinVer].forEach(id => { const o = pedidos.get(id); if (!o || o.estado !== 'pendiente') sinVer.delete(id); });   // lo que ya no está pendiente deja de pedir atención
  render(); alertar(); programarCocina();
};
const alErrorEscucha = e => {
  console.error('[Z18 cocina] La escucha de pedidos se cortó:', e);
  if (e && (e.code === 'permission-denied' || e.code === 'unauthenticated')) { const u = usuario; pararTablero(); usuario = null; esDueno = false; turnoActivo = false; pedirSonido(false); if (u) sinPermiso(u, 'Esta cuenta ya no tiene permiso para ver los pedidos.'); return; }
  pintarRed('error');
  $('avisoErrorTexto').textContent = 'Se cortó la conexión con los pedidos (' + ((e && e.code) || 'error') + '). Reintentando…'; $('avisoError').hidden = false;
  clearTimeout(reintento); reintento = setTimeout(escuchar, Math.min(30000, 4000 * 2 ** reintentoN++));
};
$('btnReintentar').addEventListener('click', () => { reintentoN = 0; pintarRed('conectando'); escuchar(); });

// ── Armado de cada tarjeta ──
const waLink = o => {
  if (!/^\d{8,15}$/.test(o.telefono)) return '';
  const n = o.nombre.trim().split(/\s+/)[0] || 'cliente', r = `N° ${o.ref}`;
  const texto = {
    pendiente: `Hola ${n}, recibimos tu pedido ${r} en Z18. Enseguida lo empezamos a preparar.`,
    preparando: `Hola ${n}, tu pedido ${r} ya está en preparación.`,
    listo: o.tipo === 'retiro' ? `Hola ${n}, tu pedido ${r} ya está listo para retirar.` : `Hola ${n}, tu pedido ${r} va en camino.`,
    entregado: `Gracias por tu pedido, ${n}. ¡Que lo disfrutes! — Z18`,
    cancelado: `Hola ${n}, tuvimos que cancelar tu pedido ${r}. Escribinos y lo resolvemos.`
  }[o.estado];
  return `https://wa.me/${o.telefono}?text=${encodeURIComponent(texto)}`;
};
const mapaLink = dir => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(dir + ', Montevideo, Uruguay');
const textoPrincipal = o => o.estado === 'pendiente' ? 'Empezar a preparar' : o.estado === 'preparando' ? (o.tipo === 'retiro' ? 'Listo para retirar' : 'Sale en camino') : 'Entregado';
const iconoPrincipal = o => o.estado === 'pendiente' ? 'utensils' : o.estado === 'preparando' ? (o.tipo === 'retiro' ? 'bell' : 'motorcycle') : 'check';
const firmaDe = o => [o.estado, o.nombre, o.telefono, o.tipo, o.direccion, o.items.join('|'), o.notas, o.total, o.creado, +sinVer.has(o.id), +enEspera.has(o.id), +movidos.has(o.id), +(armado === o.id)].join('¦');
const construirTarjeta = o => {
  const sig = SIGUIENTE[o.estado], atras = ATRAS[o.estado], espera = enEspera.has(o.id), wa = waLink(o);
  const boton = (clase, accion, hijos, onclick) => el('button', { type: 'button', class: 'btn ' + clase, dataset: { accion }, disabled: espera, onclick }, hijos);
  const lineas = o.items.map(t => { const m = /^(\d{1,3}) x (.+)$/.exec(t); return el('li', null, m ? [el('b', null, m[1] + '×'), m[2]] : t); });
  return el('article', { class: 'pedido' + (sinVer.has(o.id) ? ' nuevo' : '') + (movidos.has(o.id) ? ' movido' : ''), dataset: { id: o.id, estado: o.estado, tipo: o.tipo }, 'aria-label': `Pedido ${o.ref} de ${o.nombre}, ${NOMBRE_ESTADO[o.estado]}`, onclick: () => marcarVisto(o.id) },
    el('div', { class: 'p-cab' },
      el('span', { class: 'p-ref' }, '#' + o.ref),
      sinVer.has(o.id) ? el('span', { class: 'p-nuevo' }, 'NUEVO') : null,
      el('span', { class: 'p-hora' }, hhmm(o.creado) + ' · ', el('span', { class: 'p-edad ' + urgencia(o), dataset: { t: o.creado, estado: o.estado } }, haceTexto(o.creado)))),
    el('div', { class: 'p-cliente' },
      el('b', null, o.nombre),
      el('span', { class: 'p-tipo ' + o.tipo }, ico(o.tipo === 'retiro' ? 'store' : 'motorcycle'), o.tipo === 'retiro' ? 'Retira en el local' : (o.estado === 'listo' ? 'En camino' : 'Delivery'))),
    o.tipo === 'delivery' && o.direccion ? el('a', { class: 'p-dir', href: mapaLink(o.direccion), target: '_blank', rel: 'noopener noreferrer' }, ico('location-dot'), o.direccion) : null,
    el('ul', { class: 'p-items', 'aria-label': 'Productos' }, lineas),
    o.notas ? el('p', { class: 'p-notas' }, o.notas) : null,
    el('p', { class: 'p-total' }, el('span', null, 'Total'), el('span', null, dinero(o.total))),
    el('div', { class: 'p-acciones' },
      sig ? boton(`principal-fila hacia-${sig}`, 'siguiente', [ico(iconoPrincipal(o)), textoPrincipal(o)], () => cambiarEstado(o.id, sig)) : null,
      wa ? el('a', { class: 'btn wa', href: wa, target: '_blank', rel: 'noopener noreferrer', dataset: { accion: 'whatsapp' } }, ico('whatsapp'), 'WhatsApp') : null,
      puedeDarPuntos(o) ? boton('', 'puntos', [ico('star'), 'Puntos Z +' + puntosDePedido(o)], () => abrirCodigoPedido(o)) : null,
      atras ? boton('', 'atras', [ico('arrow-rotate-left'), o.estado === 'cancelado' ? 'Reabrir' : o.estado === 'entregado' ? 'Deshacer entrega' : 'Volver a ' + NOMBRE_ESTADO[atras].toLowerCase()], () => cambiarEstado(o.id, atras)) : null,
      PUEDE_CANCELAR.includes(o.estado) ? boton('peligro' + (armado === o.id ? ' armado' : ''), 'cancelar', [ico('xmark'), armado === o.id ? '¿Seguro? Tocá otra vez' : 'Cancelar'], () => cancelar(o.id)) : null));
};
const tarjeta = o => {
  const firma = firmaDe(o), t = tarjetas.get(o.id);
  if (t && t.firma === firma) return t.el;
  const e = construirTarjeta(o); tarjetas.set(o.id, { el: e, firma }); return e;
};
const render = () => {
  if (!usuario) return;
  const foco = document.activeElement && document.activeElement.closest ? document.activeElement.closest('.pedido') : null;
  const focoId = foco && foco.dataset.id, focoAccion = foco && document.activeElement.dataset ? document.activeElement.dataset.accion : null;
  const por = { pendiente: [], preparando: [], listo: [], entregado: [], cancelado: [] }, limite = Date.now() - VENTANA_HORAS * 3600e3;
  pedidos.forEach(o => { if (o.creado >= limite) por[o.estado].push(o); });
  const antiguoPrimero = (a, b) => a.creado - b.creado || (a.id < b.id ? -1 : 1), nuevoPrimero = (a, b) => b.creado - a.creado || (a.id < b.id ? -1 : 1);
  ['pendiente', 'preparando', 'listo'].forEach(k => por[k].sort(antiguoPrimero));          // lo más viejo arriba: se cocina en el orden en que llegó
  ['entregado', 'cancelado'].forEach(k => por[k].sort(nuevoPrimero));
  const total = { entregado: por.entregado.length }; por.entregado = por.entregado.slice(0, ENTREGADOS_VISIBLES);
  const vivos = new Set();
  ESTADOS.forEach(k => {
    $(COLUMNA[k]).replaceChildren(...por[k].map(o => { vivos.add(o.id); return tarjeta(o); }));
    const n = k === 'entregado' ? total.entregado : por[k].length;
    $('cN' + k).textContent = n;
    if ($('pN' + k)) $('pN' + k).textContent = n;                                       // (los cancelados no tienen pestaña)
  });
  [...tarjetas.keys()].forEach(id => { if (!vivos.has(id)) tarjetas.delete(id); });
  $('nPendiente').textContent = por.pendiente.length; $('nPreparando').textContent = por.preparando.length; $('nListo').textContent = por.listo.length;
  $('cancelados').hidden = !por.cancelado.length; $('cNcancelado').textContent = por.cancelado.length;
  $('masEntregados').hidden = total.entregado <= ENTREGADOS_VISIBLES; $('masEntregados').textContent = `Y ${total.entregado - ENTREGADOS_VISIBLES} entregados más (se ven los ${ENTREGADOS_VISIBLES} más nuevos).`;
  $('alertaNuevos').hidden = !sinVer.size; $('alertaTexto').textContent = sinVer.size === 1 ? '1 pedido nuevo' : `${sinVer.size} pedidos nuevos`;
  document.title = (por.pendiente.length ? `(${por.pendiente.length}) ` : '') + 'Cocina · Z18';
  if (focoId && tarjetas.has(focoId)) { const b = tarjetas.get(focoId).el.querySelector(`[data-accion="${focoAccion}"]`); if (b && !b.disabled) b.focus({ preventScroll: true }); }
};
const actualizarEdades = () => document.querySelectorAll('.p-edad').forEach(s => {   // «hace 5 min» y el color de atención / urgente, sin rearmar la tarjeta
  const t = +s.dataset.t; s.textContent = haceTexto(t);
  const u = urgencia({ estado: s.dataset.estado, creado: t }); s.className = 'p-edad ' + u;
});

// ── Acciones ──
const marcarVisto = id => { if (sinVer.delete(id)) { render(); alertar(); } };
const cambiarEstado = async (id, nuevo) => {
  const o = pedidos.get(id);
  if (!o || enEspera.has(id) || !usuario) return;
  if (!(nuevo === SIGUIENTE[o.estado] || nuevo === ATRAS[o.estado] || (nuevo === 'cancelado' && PUEDE_CANCELAR.includes(o.estado)))) return;   // solo los pasos que las reglas permiten
  enEspera.add(id); movidos.add(id); sinVer.delete(id); armado = null;
  setTimeout(() => { enEspera.delete(id); render(); }, ESPERA_TOQUE_MS);
  setTimeout(() => { movidos.delete(id); render(); }, 1500);
  render(); alertar();
  try { await fb.updateDoc(fb.doc(fb.db, 'pedidos', id), { estado: nuevo, estadoAnterior: o.estado, actualizadoEn: fb.serverTimestamp(), actualizadoPor: usuario.uid }); }
  catch (e) {
    console.error('[Z18 cocina] No se pudo cambiar el estado:', e);
    avisar(e && e.code === 'permission-denied' ? 'Ese pedido ya lo cambió otro dispositivo: la pantalla se actualizó.' : 'No se pudo cambiar el estado. Revisá la conexión.', true);
    render();
  }
};
const cancelar = id => {                             // dos toques: el primero arma el botón, el segundo cancela
  clearTimeout(armadoTimer);
  if (armado !== id) { armado = id; armadoTimer = setTimeout(() => { armado = null; render(); }, 4000); render(); return; }
  armado = null; cambiarEstado(id, 'cancelado');
};
$('btnSilenciar').addEventListener('click', () => { sinVer.clear(); render(); alertar(); });
$('btnVer').addEventListener('click', () => { verModo('pedidos'); verColumna('pendiente'); const c = document.querySelector('.pedido.nuevo') || $('lPendiente').firstElementChild; if (c) c.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'smooth' }); });   // los pendientes van del más viejo al más nuevo: el pedido nuevo suele quedar al final de la lista, así que «Ver» lleva hasta ESE
const verColumna = v => { $('tablero').dataset.ver = v; document.querySelectorAll('#pestanas button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ver === v))); };
$('pestanas').addEventListener('click', e => { const b = e.target.closest('button[data-ver]'); if (b) verColumna(b.dataset.ver); });

// ── Ciclo de vida del tablero ──
let ticTac = 0;
const iniciarTablero = () => {
  pararTablero();
  pintarRed('conectando'); escuchar(); escucharStock(); escucharLocal(); escucharCarta(); escucharNuevos(); escucharAvisos(); escucharEntrega(); escucharHorario(); escucharEdiciones(); if (esDueno) { escucharPersonal(); $('btnPersonal').hidden = false; }
  escucharRespaldo(); escucharIngredientes();
  const tic = () => { $('reloj').textContent = hhmm(Date.now()); actualizarEdades(); pintarLocal(); if (Date.now() - escuchaDesde > RENOVAR_ESCUCHA_MS) escuchar(); };
  tic(); ticTac = setInterval(tic, 15000);
  window.addEventListener('online', alVolverLaRed); window.addEventListener('offline', alPerderLaRed);
};
const alPerderLaRed = () => pintarRed('cache');
const alVolverLaRed = () => pintarRed(sembrado ? 'vivo' : 'conectando');
function pararTablero() {
  if (desuscribir) { desuscribir(); desuscribir = null; }
  escuchaSeq++; clearTimeout(reintento); clearInterval(ticTac); ticTac = 0; clearTimeout(armadoTimer); armado = null;
  window.removeEventListener('online', alVolverLaRed); window.removeEventListener('offline', alPerderLaRed);
  pedidos.clear(); vistos.clear(); sinVer.clear(); enEspera.clear(); movidos.clear(); tarjetas.clear(); sembrado = false; reintentoN = 0;
  ESTADOS.forEach(k => $(COLUMNA[k]).replaceChildren());
  pararStock(); pararLocal(); pararCarta(); pararNuevos(); pararAvisos(); pararResumen(); pararEntrega(); pararHorario(); pararEdiciones(); pararPersonal(); pararRespaldo(); pararIngredientes(); limpiarCodigos(); alertar(); document.title = 'Cocina · Z18';
}

// ───────────────────────── 7) Códigos de Puntos Z ─────────────────────────
// Antes cada código se cargaba a mano en la consola de Firebase. Ahora se crean acá: un documento  codigos_puntos/{CÓDIGO}  con EXACTAMENTE { puntos, usado: false }
// (los dos campos de siempre: así el canje de la web —que después agrega usado = true, fecha_canje y canjeado_por— sigue funcionando igual). Las reglas (kdsCodigoNuevoOk) exigen lo mismo.
// Nunca se pisa un código que ya existe (las reglas no dejan al personal modificar uno): crear dos veces el mismo es imposible.
const PESOS_POR_PUNTO = 25;                          // «Cada $25 de compra = 1 Punto Z» (igual que la web)
const MAX_PUNTOS = 500;                              // tope por código (lo exigen las reglas)
const MAX_CANTIDAD = 20;                             // códigos por tanda
const MAX_DISPONIBLES = 100;                         // la lista de «sin usar» baja como mucho 100 documentos
const PUNTOS_MISION = 10;                            // lo que valen hoy las misiones semanales (+10 PTS)
const ESPERA_FIREBASE_MS = 20000;                    // sin respuesta de Firebase en 20 s → se avisa (sin conexión, una escritura queda esperando y no falla sola)
const SITIO_WEB = 'https://z18-web.vercel.app';
const ALFABETO_CODIGO = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';     // 32 símbolos, sin I, O, 0 ni 1: no se confunden al dictarlos
const SIN_M_NI_X = ALFABETO_CODIGO.replace(/[MX]/g, '');         // un código de compra no puede empezar con M ni X: esas letras son de las misiones semanales
const CODIGO_RE = /^Z18-[A-Z0-9]{4}-[A-Z0-9]{4}$/;               // el mismo formato que exigen las reglas
const ID_PEDIDO_RE = /^[A-Z0-9]{11,}$/;              // los identificadores que arma cocina.js (20 letras/números); cualquier otro no ofrece botón de puntos
const TIPOS_CODIGO = {
  comun: { nombre: 'Compra', prefijo: '' },
  miercoles: { nombre: 'Rescate de Miércoles', prefijo: 'M' },
  combo: { nombre: 'Combo Completo', prefijo: 'X' }
};
const tipoDeCodigo = c => (c.startsWith('Z18-M') ? 'miercoles' : c.startsWith('Z18-X') ? 'combo' : 'comun');
const puntosDeMonto = m => Math.floor(Math.max(0, +m || 0) / PESOS_POR_PUNTO);
const puntosDePedido = o => Math.min(MAX_PUNTOS, puntosDeMonto(o.total));
const puedeDarPuntos = o => (o.estado === 'listo' || o.estado === 'entregado') && ID_PEDIDO_RE.test(o.id) && puntosDePedido(o) >= 1;
const textoPuntos = n => `${n} ${n === 1 ? 'Punto Z' : 'Puntos Z'}`;
const primerNombre = n => n.trim().split(/\s+/)[0] || '';

// Al azar de verdad (crypto) y SIN sesgo: si el byte cae en el «resto» que no divide justo el alfabeto, se sortea de nuevo.
const bytesAzar = n => { const b = new Uint8Array(n); if (self.crypto && self.crypto.getRandomValues) self.crypto.getRandomValues(b); else for (let i = 0; i < n; i++) b[i] = Math.floor(Math.random() * 256); return b; };
const elegir = alfabeto => { const tope = 256 - (256 % alfabeto.length); for (;;) for (const x of bytesAzar(16)) if (x < tope) return alfabeto[x % alfabeto.length]; };
const azarTexto = (n, alfabeto = ALFABETO_CODIGO) => Array.from({ length: n }, () => elegir(alfabeto)).join('');
const codigoAzar = tipo => 'Z18-' + (TIPOS_CODIGO[tipo].prefijo || elegir(SIN_M_NI_X)) + azarTexto(3) + '-' + azarTexto(4);
// El código de UN pedido sale del identificador del pedido (Z18-P + 3 letras, guion, 4 letras): es SIEMPRE el mismo para ese pedido, así que tocar «Puntos Z» dos veces no entrega
// los puntos dos veces (la segunda vez las reglas no dejan pisarlo y solo se muestra el que ya estaba). Solo el personal puede crear el documento: conocer la cuenta no da puntos.
const codigoDePedido = id => 'Z18-P' + id.slice(4, 7) + '-' + id.slice(7, 11);

const conTiempo = (p, ms = ESPERA_FIREBASE_MS) => new Promise((ok, mal) => {
  const t = setTimeout(() => mal(Object.assign(new Error('Firebase no respondió'), { code: 'timeout' })), ms);
  p.then(v => { clearTimeout(t); ok(v); }, e => { clearTimeout(t); mal(e); });
});
const refCodigo = codigo => fb.doc(fb.db, 'codigos_puntos', codigo);
const crearCodigo = (codigo, puntos) => conTiempo(fb.setDoc(refCodigo(codigo), { puntos, usado: false }));     // «pisar» uno que existe cuenta como actualización y las reglas lo rechazan
const existeCodigo = async codigo => { try { return (await conTiempo(fb.getDoc(refCodigo(codigo)))).exists(); } catch (e) { return false; } };
const crearAzar = async (tipo, puntos) => {          // si justo sale un código que ya existe (casi imposible) se sortea otro; cualquier otro error se informa
  for (let i = 0; i < 5; i++) {
    const codigo = codigoAzar(tipo);
    try { await crearCodigo(codigo, puntos); return codigo; }
    catch (e) { if (!(e && e.code === 'permission-denied' && await existeCodigo(codigo))) throw e; }
  }
  throw Object.assign(new Error('No se pudo sortear un código libre'), { code: 'colision' });
};
const errorCodigos = (e, accion) => {
  const c = (e && e.code) || '';
  if (c === 'unavailable' || c === 'auth/network-request-failed' || c === 'deadline-exceeded') return 'No hay conexión con Firebase. Revisá internet e intentá de nuevo.';
  if (c === 'timeout') return accion === 'buscar' || accion === 'listar' ? 'Firebase no respondió. Revisá la conexión e intentá de nuevo.' : 'Firebase no respondió (¿sin conexión?). Si el código llegó a crearse, aparece al buscarlo: revisalo antes de crear otro.';
  if (c === 'colision') return 'No se pudo sortear un código libre. Probá de nuevo.';
  if (c === 'permission-denied') return accion === 'anular' ? 'No se pudo anular: ese código ya se usó (o ya no existe).' : 'Firebase no lo permitió. Revisá que hayas pegado y publicado el bloque nuevo de reglas (el de «codigos_puntos») y que tu cuenta esté en «staff».';
  console.error('[Z18 cocina] códigos:', e);
  return 'No se pudo completar (' + (c || 'error') + '). Probá de nuevo.';
};

// Texto listo para pegar en WhatsApp. o = { puntos, tipo, nombre?, ref? }
const mensajeCodigo = (codigo, o) => {
  const pts = '+' + textoPuntos(o.puntos);
  if (o.tipo === 'comun') return `${o.nombre ? 'Hola ' + o.nombre + ', gracias' : '¡Gracias'} por tu pedido${o.ref ? ' N° ' + o.ref : ''} en Z18! 🍔\n\nTu código de Puntos Z: ${codigo} (${pts}).\n\nIngresalo en ${SITIO_WEB} → «Mi cuenta» → «¿Tenés un código de tu pedido?».`;
  const m = TIPOS_CODIGO[o.tipo].nombre;
  return `¡Gracias por tu pedido en Z18! 🍔\n\nTu código de la misión «${m}»: ${codigo} (${pts}).\n\nIngresalo en ${SITIO_WEB} → «Mi cuenta» → «Misiones Z18» → «${m}». Vale una vez por semana.`;
};
const copiar = async (texto, aviso) => {
  try { await navigator.clipboard.writeText(texto); avisar(aviso); return; } catch (e) { /* sin permiso para el portapapeles: plan B */ }
  const t = el('textarea', { readonly: true, 'aria-hidden': 'true', style: 'position:fixed;top:0;left:0;opacity:0' }); t.value = texto;
  document.body.append(t); t.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
  t.remove(); avisar(ok ? aviso : 'No se pudo copiar: mantené apretado el código y copialo a mano.', !ok);
};

// ── Secciones del panel: Pedidos / Códigos (el cambio es solo de estilos: la escucha de pedidos y la alerta siguen andando en las dos) ──
const verModo = m => {
  $('vTablero').dataset.modo = m;
  if (m === 'resumen') cargarResumen();
  document.querySelectorAll('#modos button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.modo === m)));
};
$('modos').addEventListener('click', e => { const b = e.target.closest('button[data-modo]'); if (b) verModo(b.dataset.modo); });

// ── Filas de código (las usan «Creados ahora», «Buscar» y «Sin usar») ──
const botonAnular = codigo => {                      // dos toques, como «Cancelar» en los pedidos: el primero arma el botón y el segundo anula
  let timer = 0;
  const texto = el('span', null, 'Anular');
  const b = el('button', { type: 'button', class: 'btn peligro', onclick: async () => {
    if (!timer) { texto.textContent = '¿Seguro? Tocá otra vez'; b.classList.add('armado'); timer = setTimeout(() => { timer = 0; texto.textContent = 'Anular'; b.classList.remove('armado'); }, 4000); return; }
    clearTimeout(timer); timer = 0; b.disabled = true;
    await anularCodigo(codigo);
    b.disabled = false; texto.textContent = 'Anular'; b.classList.remove('armado');
  } }, ico('trash-can'), texto);
  return b;
};
const filaCodigo = (codigo, d) => {                  // d = { puntos, tipo, usado?, detalle? }  (usado undefined = no se sabe todavía: recién creado)
  const tipo = d.tipo || tipoDeCodigo(codigo), libre = d.usado === false || d.usado === undefined;
  return el('li', { class: 'codigo-fila', dataset: { codigo } },
    el('div', { class: 'cf-info' },
      el('code', { class: 'cf-codigo' }, codigo),
      el('span', { class: 'cf-detalle' }, (Number.isInteger(d.puntos) ? '+' + textoPuntos(d.puntos) : 'Puntos sin dato') + ' · ' + TIPOS_CODIGO[tipo].nombre + (d.detalle ? ' · ' + d.detalle : '')),
      d.usado === undefined ? null : el('span', { class: 'cf-estado ' + (libre ? 'libre' : 'usado') }, libre ? 'Sin usar' : 'Ya canjeado')),
    el('div', { class: 'cf-acciones' },
      el('button', { type: 'button', class: 'btn', onclick: () => copiar(codigo, 'Código copiado') }, ico('copy'), el('span', null, 'Copiar código')),
      libre && Number.isInteger(d.puntos) ? el('button', { type: 'button', class: 'btn', onclick: () => copiar(mensajeCodigo(codigo, { puntos: d.puntos, tipo }), 'Mensaje copiado') }, ico('copy'), el('span', null, 'Copiar mensaje')) : null,
      libre ? botonAnular(codigo) : null));
};
const anularCodigo = async codigo => {
  const sesion = sesionSeq;
  try { await conTiempo(fb.deleteDoc(refCodigo(codigo))); }
  catch (e) { if (sesion === sesionSeq) avisar(errorCodigos(e, 'anular'), true); return; }
  if (sesion !== sesionSeq) return;
  document.querySelectorAll('.codigo-fila').forEach(f => { if (f.dataset.codigo === codigo) f.remove(); });
  $('cdCreadosCaja').hidden = !$('lCreados').children.length;
  avisar('Código anulado');
};

// ── Crear ──
const tipoElegido = () => { const r = document.querySelector('input[name="cdTipo"]:checked'); return r ? r.value : 'comun'; };
const enteroDe = input => (/^\d+$/.test(input.value.trim()) ? parseInt(input.value.trim(), 10) : NaN);
const pintarTipo = () => {
  const tipo = tipoElegido(), mision = tipo !== 'comun';
  $('cdMontoCampo').hidden = mision;
  $('cdAyuda').textContent = mision
    ? `Misión semanal: el cliente ingresa el código en «Mi cuenta» → «Misiones Z18» → «${TIPOS_CODIGO[tipo].nombre}». Vale una vez por semana y suma ${PUNTOS_MISION} puntos.`
    : `Cada $${PESOS_POR_PUNTO} de compra = 1 Punto Z (un pedido de $450 → 18 puntos). Máximo ${MAX_PUNTOS} puntos por código.`;
  $('cdPuntos').value = mision ? PUNTOS_MISION : (enteroDe($('cdMonto')) >= 0 ? puntosDeMonto(enteroDe($('cdMonto'))) || '' : '');
};
document.querySelectorAll('input[name="cdTipo"]').forEach(r => r.addEventListener('change', pintarTipo));
$('cdMonto').addEventListener('input', () => { const m = enteroDe($('cdMonto')); $('cdPuntos').value = m >= 0 ? puntosDeMonto(m) || '' : ''; });   // el monto calcula los puntos; después se pueden corregir a mano
$('formCodigo').addEventListener('submit', async e => {
  e.preventDefault();
  if (!usuario) return;
  const tipo = tipoElegido(), puntos = enteroDe($('cdPuntos')), cantidad = enteroDe($('cdCantidad')), sesion = sesionSeq;
  const mal = !(puntos >= 1 && puntos <= MAX_PUNTOS) ? ['cdPuntos', `Los puntos tienen que ser un número entero de 1 a ${MAX_PUNTOS}.`]
    : !(cantidad >= 1 && cantidad <= MAX_CANTIDAD) ? ['cdCantidad', `La cantidad tiene que ser un número entero de 1 a ${MAX_CANTIDAD}.`] : null;
  $('cdError').textContent = mal ? mal[1] : '';
  if (mal) { $(mal[0]).focus(); return; }
  const b = $('cdCrear'), t = b.lastElementChild; b.disabled = true; t.textContent = 'Creando…';
  const creados = []; let fallo = null;
  for (let i = 0; i < cantidad && sesion === sesionSeq; i++) { try { creados.push(await crearAzar(tipo, puntos)); } catch (er) { fallo = er; break; } }
  if (sesion !== sesionSeq) return;
  creados.slice().reverse().forEach(c => $('lCreados').prepend(filaCodigo(c, { puntos, tipo })));      // el último creado queda arriba
  $('cdCreadosCaja').hidden = !$('lCreados').children.length;
  $('cdError').textContent = fallo ? (creados.length ? `Se crearon ${creados.length} de ${cantidad}. ` : '') + errorCodigos(fallo, 'crear') : '';
  if (creados.length) { avisar(creados.length === 1 ? 'Código creado' : `${creados.length} códigos creados`); $('cdCreadosCaja').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  b.disabled = false; t.textContent = 'Crear código';
});

// ── Buscar y ver los que siguen sin usar ──
$('formBuscar').addEventListener('submit', async e => {
  e.preventDefault();
  if (!usuario) return;
  const codigo = $('bqCodigo').value.trim().toUpperCase(), sesion = sesionSeq;
  $('bqResultado').replaceChildren();
  const mal = !codigo ? 'Escribí el código que querés buscar.' : codigo.length > 40 || /[^A-Z0-9_-]/.test(codigo) ? 'Ese código no es válido: tiene solo letras, números y guiones.' : '';
  $('bqError').textContent = mal; if (mal) return;
  const b = $('bqBuscar'); b.disabled = true;
  try {
    const s = await conTiempo(fb.getDoc(refCodigo(codigo)));
    if (sesion !== sesionSeq) return;
    if (!s.exists()) $('bqError').textContent = `No existe ningún código «${codigo}».`;
    else {
      const d = s.data() || {}, usado = d.usado !== false, f = usado && typeof d.fecha_canje === 'string' ? new Date(d.fecha_canje) : null;
      const cuando = f && !isNaN(f) ? 'canjeado el ' + f.toLocaleString('es-UY', { timeZone: ZONA, day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }) : '';
      $('bqResultado').append(filaCodigo(codigo, { puntos: d.puntos, usado, detalle: cuando }));
    }
  } catch (er) { if (sesion === sesionSeq) $('bqError').textContent = errorCodigos(er, 'buscar'); }
  finally { b.disabled = false; }
});
$('btnDisponibles').addEventListener('click', async () => {
  if (!usuario) return;
  const sesion = sesionSeq, b = $('btnDisponibles'); b.disabled = true; $('dispNota').textContent = 'Buscando…';
  try {
    const s = await conTiempo(fb.getDocs(fb.query(fb.collection(fb.db, 'codigos_puntos'), fb.where('usado', '==', false), fb.limit(MAX_DISPONIBLES))));
    if (sesion !== sesionSeq) return;
    const filas = s.docs.map(d => ({ codigo: d.id, puntos: d.data().puntos })).sort((x, y) => (x.codigo < y.codigo ? -1 : 1));
    $('lDisponibles').replaceChildren(...filas.map(f => filaCodigo(f.codigo, { puntos: f.puntos, usado: false })));
    $('dispNota').textContent = !filas.length ? 'No hay códigos sin usar.' : filas.length >= MAX_DISPONIBLES ? `Se muestran ${MAX_DISPONIBLES} códigos sin usar (puede haber más).` : `${filas.length} ${filas.length === 1 ? 'código sin usar' : 'códigos sin usar'}.`;
  } catch (er) { if (sesion === sesionSeq) $('dispNota').textContent = errorCodigos(er, 'listar'); }
  finally { b.disabled = false; }
});

// ── Código de UN pedido: botón «Puntos Z» de la tarjeta ──
let dialogoSeq = 0, focoAntes = null, codigoDialogo = null;
const abrirCodigoPedido = o => {
  const codigo = codigoDePedido(o.id), puntos = puntosDePedido(o), mia = ++dialogoSeq, sesion = sesionSeq;
  focoAntes = document.activeElement; codigoDialogo = null;
  $('cpPedido').textContent = `Pedido #${o.ref} · ${o.nombre} · ${dinero(o.total)}`;
  $('cpCargando').hidden = false; $('cpResultado').hidden = true; $('cpAcciones').hidden = true; $('cpError').textContent = '';
  $('vCodigoPedido').hidden = false; $('vTablero').inert = true; $('cpCerrar').focus();
  (async () => {
    let doc = null, nuevo = false;
    try { await crearCodigo(codigo, puntos); nuevo = true; doc = { puntos, usado: false }; }
    catch (e) {
      if (e && e.code === 'permission-denied') { try { const s = await conTiempo(fb.getDoc(refCodigo(codigo))); if (s.exists()) doc = s.data(); } catch (e2) {} }   // ¿ya lo habían creado antes? entonces se muestra ese
      if (!doc) { if (mia === dialogoSeq && sesion === sesionSeq) { $('cpCargando').hidden = true; $('cpError').textContent = errorCodigos(e, 'crear'); } return; }
    }
    if (mia !== dialogoSeq || sesion !== sesionSeq) return;
    const real = Number.isInteger(doc.puntos) ? doc.puntos : puntos, usado = doc.usado !== false;
    codigoDialogo = { codigo, puntos: real, tipo: 'comun', nombre: primerNombre(o.nombre), ref: o.ref };
    $('cpCodigo').textContent = codigo;
    $('cpDetalle').textContent = (nuevo ? 'Código creado. ' : usado ? 'Este código ya lo canjeó el cliente. ' : 'Este pedido ya tenía su código y todavía no se canjeó. ') + `Vale +${textoPuntos(real)} (cada $${PESOS_POR_PUNTO} = 1).`;
    const wa = /^\d{8,15}$/.test(o.telefono) ? `https://wa.me/${o.telefono}?text=${encodeURIComponent(mensajeCodigo(codigo, codigoDialogo))}` : '';
    $('cpWhatsapp').hidden = !wa; if (wa) $('cpWhatsapp').href = wa;
    $('cpCargando').hidden = true; $('cpResultado').hidden = false; $('cpAcciones').hidden = usado;
    if (!usado) $('cpCopiar').focus();
  })();
};
const cerrarCodigoPedido = () => {
  if ($('vCodigoPedido').hidden) return;
  dialogoSeq++; $('vCodigoPedido').hidden = true; $('vTablero').inert = !$('vSonido').hidden;
  if (focoAntes && focoAntes.isConnected) focoAntes.focus({ preventScroll: true });
  focoAntes = null; codigoDialogo = null;
};
$('cpCerrar').addEventListener('click', cerrarCodigoPedido);
$('vCodigoPedido').addEventListener('click', e => { if (e.target === $('vCodigoPedido')) cerrarCodigoPedido(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarCodigoPedido(); });
$('cpCopiar').addEventListener('click', () => { if (codigoDialogo) copiar(codigoDialogo.codigo, 'Código copiado'); });
$('cpCopiarMsg').addEventListener('click', () => { if (codigoDialogo) copiar(mensajeCodigo(codigoDialogo.codigo, codigoDialogo), 'Mensaje copiado'); });

const limpiarCodigos = () => {                       // al salir (o al entrar otra cuenta) no queda nada de la sesión anterior en pantalla
  cerrarCodigoPedido(); verModo('pedidos');
  ['lCreados', 'lDisponibles', 'bqResultado'].forEach(id => $(id).replaceChildren());
  ['cdError', 'bqError', 'dispNota'].forEach(id => { $(id).textContent = ''; });
  $('bqCodigo').value = ''; $('cdMonto').value = ''; $('cdCantidad').value = '1'; $('cdCreadosCaja').hidden = true;
  const b = $('cdCrear'); b.disabled = false; b.lastElementChild.textContent = 'Crear código'; $('bqBuscar').disabled = false; $('btnDisponibles').disabled = false;
  document.querySelector('input[name="cdTipo"][value="comun"]').checked = true; pintarTipo();
};
pintarTipo();

// ───────────────────────── Stock ─────────────────────────
// Un solo documento: config/stock = { agotados: [nombres], actualizadoEn, actualizadoPor }. La web lo lee con stock.js.
// ⚠️ Los nombres son los de MENU (app.js). Si se agrega o renombra un producto allá, se cambia también acá.
const CARTA_STOCK = [
  ['Hamburguesas', ['Z18 Original', 'Clásica 18', 'Smash', 'The Bunker', 'Crispy BBQ']],
  ['Combos', ['Combo Z18 Original', 'Combo Clásica 18', 'Combo Smash', 'Combo The Bunker', 'Combo Crispy BBQ', 'Combo Salchipapa Z18']],
  ['Milanesas al plato', ['Napolitana al plato con papas fritas', 'Napolitana al plato para 2 personas', 'Milanesa al plato con cheddar y panceta', 'Milanesa para 2 con cheddar y panceta']],
  ['Pizzas y promos', ['Pizza al molde (sólo salsa)', 'Pizza al molde con muzzarella', 'Súper Promo Pizzeta', 'Súper Promo Dupla']],
  ['Menú de Reclutas', ['Z-Junior Burger', 'Z-Junior Nuggets']],
  ['Minutas', ['Papas fritas', 'Papas con cheddar y bacon', 'Salchipapa Z18']],
  ['Bebidas', ['Coca-Cola 600 ml', 'Coca-Cola 1.5 L', 'Smith44 (473 ml)']],
  ['Extras', ['Medallón extra (100 g)', 'Huevo frito', 'Bacon crocante', 'Queso cheddar', 'Mejora de papas: cheddar y bacon']]
];
let stockAgotados = new Set(), stockBaja = null, stockListo = false;
const refStock = () => fb.doc(fb.db, 'config', 'stock');
const botonesStock = new Map();
const pintarStock = () => {
  botonesStock.forEach((b, nombre) => {
    const sin = stockAgotados.has(nombre), falta = ingredientesQueFaltan(nombre);
    b.setAttribute('aria-pressed', String(sin || falta.length > 0));
    b.lastElementChild.textContent = sin ? 'Agotado' : falta.length ? `Sin ${falta.join(', ')}` : 'Hay';
  });
};
const armarStock = () => {
  if (botonesStock.size) return;
  CARTA_STOCK.forEach(([grupo, nombres]) => {
    const botones = nombres.map(nombre => {
      const b = el('button', { type: 'button', class: 'st-item', 'aria-pressed': 'false', disabled: true, onclick: () => cambiarStock(nombre) }, el('span', null, nombre), el('b', null, '…'));
      botonesStock.set(nombre, b);
      return b;
    });
    $('stLista').append(el('section', { class: 'caja' }, el('h3', null, grupo), ...botones));
  });
};
const errorStock = e => (e && e.code === 'permission-denied'
  ? 'Firebase no lo permitió. Falta publicar las reglas de Stock en Firebase → Firestore → Reglas.'
  : 'No se pudo conectar con el stock. Revisá internet y volvé a entrar.');
const escucharStock = () => {
  pararStock(); armarStock();
  $('stEstado').textContent = 'Cargando el stock…';
  stockBaja = fb.onSnapshot(refStock(), { includeMetadataChanges: true }, snap => {
    const lista = snap.exists() ? snap.data().agotados : [];
    stockAgotados = new Set(Array.isArray(lista) ? lista : []);
    pintarStock();
    stockListo = true;
    botonesStock.forEach(b => { b.disabled = false; });
    $('stError').textContent = '';
    $('stEstado').textContent = snap.metadata.hasPendingWrites ? 'Guardando… (todavía no llegó a la web)'
      : snap.metadata.fromCache ? 'Sin conexión: puede no estar al día.'
      : stockAgotados.size ? `${stockAgotados.size} agotado(s)` : 'Todo disponible';
  }, e => {
    console.error('[Z18 stock] No se pudo leer:', e);
    $('stEstado').textContent = ''; $('stError').textContent = errorStock(e);
  });
};
function pararStock() {
  if (stockBaja) { stockBaja(); stockBaja = null; }
  stockAgotados = new Set(); stockListo = false;
  botonesStock.forEach(b => { b.disabled = true; b.lastElementChild.textContent = '…'; b.setAttribute('aria-pressed', 'false'); });
}
// arrayUnion / arrayRemove: si dos celulares marcan cosas distintas a la vez, no se pisan.
const cambiarStock = async nombre => {
  if (!usuario) return;
  const poner = !stockAgotados.has(nombre);
  $('stError').textContent = '';
  try {
    await fb.setDoc(refStock(), { agotados: (poner ? fb.arrayUnion : fb.arrayRemove)(nombre), actualizadoEn: fb.serverTimestamp(), actualizadoPor: usuario.uid }, { merge: true });
  } catch (e) {
    console.error('[Z18 stock] No se pudo guardar:', e);
    $('stError').textContent = errorStock(e); avisar(`No se pudo cambiar «${nombre}»`, true);
  }
};

// ───────────────────────── Local abierto / cerrado a mano ─────────────────────────
// config/local = { modo: 'auto' | 'abierto' | 'cerrado', hasta (ms), actualizadoEn, actualizadoPor }. Un cambio manual vence a las 06:00 de Montevideo.
let local = { modo: 'auto', hasta: 0 }, localBaja = null, localListo = false, localMeta = {};
const refLocal = () => fb.doc(fb.db, 'config', 'local');
const proximas6 = ms => (Math.floor((ms - 9 * 3600e3) / 86400e3) + 1) * 86400e3 + 9 * 3600e3;   // 06:00 en Montevideo = 09:00 UTC
const modoVigente = () => (Date.now() < local.hasta && (local.modo === 'abierto' || local.modo === 'cerrado') ? local.modo : 'auto');
function pintarLocal() {
  const m = modoVigente();
  document.querySelectorAll('#loOpciones button').forEach(b => { b.disabled = !localListo; b.setAttribute('aria-pressed', String(localListo && b.dataset.local === m)); });
  $('avisoLocal').hidden = !localListo || m === 'auto';
  $('avisoLocal').textContent = m === 'cerrado' ? 'El local está CERRADO a mano: la web no deja enviar pedidos.' : 'El local está ABIERTO a mano.';
  if (!localListo) return;
  $('loEstado').textContent = localMeta.hasPendingWrites ? 'Guardando… (todavía no llegó a la web)'
    : localMeta.fromCache ? 'Sin conexión: puede no estar al día.'
    : m === 'auto' ? 'Ahora: Automático' : `Ahora: ${m === 'cerrado' ? 'Cerrado' : 'Abierto'} a mano`;
}
const errorLocal = e => (e && e.code === 'permission-denied'
  ? 'Firebase no lo permitió. Falta publicar las reglas de Local en Firebase → Firestore → Reglas.'
  : 'No se pudo conectar. Revisá internet y volvé a entrar.');
const escucharLocal = () => {
  pararLocal();
  $('loEstado').textContent = 'Cargando…';
  localBaja = fb.onSnapshot(refLocal(), { includeMetadataChanges: true }, snap => {
    const d = snap.exists() ? snap.data() : {};
    local = { modo: d.modo || 'auto', hasta: Number(d.hasta) || 0 }; localMeta = snap.metadata; localListo = true;
    $('loError').textContent = ''; pintarLocal();
  }, e => { console.error('[Z18 local] No se pudo leer:', e); $('loEstado').textContent = ''; $('loError').textContent = errorLocal(e); });
};
function pararLocal() {
  if (localBaja) { localBaja(); localBaja = null; }
  local = { modo: 'auto', hasta: 0 }; localListo = false; pintarLocal();
}
$('loOpciones').addEventListener('click', async e => {
  const b = e.target.closest('button[data-local]');
  if (!b || !usuario) return;
  const modo = b.dataset.local;
  $('loError').textContent = '';
  try {
    await fb.setDoc(refLocal(), { modo, hasta: modo === 'auto' ? 0 : proximas6(Date.now()), actualizadoEn: fb.serverTimestamp(), actualizadoPor: usuario.uid });
  } catch (err) {
    console.error('[Z18 local] No se pudo guardar:', err);
    $('loError').textContent = errorLocal(err); avisar('No se pudo cambiar el estado del local', true);
  }
});

// ───────────────────────── Precios y productos ocultos ─────────────────────────
// config/carta = { precios: { nombre: pesos }, ocultos: [nombres], actualizadoEn, actualizadoPor }. Solo se guardan los precios que cambiaron.
// ⚠️ PRECIO_ORIGINAL repite los precios de MENU (app.js): si se cambian allá, se cambian acá.
const PRECIO_ORIGINAL = {
  'Z18 Original': 369, 'Clásica 18': 379, 'Smash': 419, 'The Bunker': 499, 'Crispy BBQ': 529,
  'Combo Z18 Original': 445, 'Combo Clásica 18': 455, 'Combo Smash': 495, 'Combo The Bunker': 575, 'Combo Crispy BBQ': 605, 'Combo Salchipapa Z18': 466,
  'Napolitana al plato con papas fritas': 520, 'Napolitana al plato para 2 personas': 990, 'Milanesa al plato con cheddar y panceta': 520, 'Milanesa para 2 con cheddar y panceta': 990,
  'Pizza al molde (sólo salsa)': 300, 'Pizza al molde con muzzarella': 370, 'Súper Promo Pizzeta': 730, 'Súper Promo Dupla': 790,
  'Z-Junior Burger': 299, 'Z-Junior Nuggets': 289,
  'Papas fritas': 180, 'Papas con cheddar y bacon': 230, 'Salchipapa Z18': 390,
  'Coca-Cola 600 ml': 90, 'Coca-Cola 1.5 L': 180, 'Smith44 (473 ml)': 90,
  'Medallón extra (100 g)': 60, 'Huevo frito': 30, 'Bacon crocante': 40, 'Queso cheddar': 40, 'Mejora de papas: cheddar y bacon': 50
};
let carta = { precios: {}, ocultos: new Set() }, cartaBaja = null, cartaLista = false;
const refCarta = () => fb.doc(fb.db, 'config', 'carta');
const filasPrecio = new Map();
const precioDe = n => carta.precios[n] || PRECIO_ORIGINAL[n];
const pintarCarta = () => {
  filasPrecio.forEach((f, n) => {
    const oc = carta.ocultos.has(n);
    if (document.activeElement !== f.campo && !f.tocado) f.campo.value = precioDe(n);
    f.nota.textContent = carta.precios[n] ? `Original: ${dinero(PRECIO_ORIGINAL[n])}` : '';
    f.ver.textContent = oc ? 'Mostrar' : 'Ocultar';
    f.ver.setAttribute('aria-pressed', String(oc));
    f.fila.classList.toggle('oculto', oc);
    f.campo.disabled = f.guardar.disabled = f.ver.disabled = !cartaLista;
  });
};
const armarCarta = () => {
  if (filasPrecio.size) return;
  CARTA_STOCK.forEach(([grupo, nombres]) => {
    const filas = nombres.map(n => {
      const campo = el('input', { type: 'number', inputmode: 'numeric', min: 1, max: 100000, step: 1, 'aria-label': `Precio de ${n}`, disabled: true });
      const guardar = el('button', { type: 'submit', class: 'btn chico', disabled: true }, 'Guardar');
      const ver = el('button', { type: 'button', class: 'btn chico', disabled: true, onclick: () => cambiarVisible(n) }, 'Ocultar');
      const nota = el('small', { class: 'suave' });
      // la mejora de papas no es un producto de la carta: no se puede ocultar (para no ofrecerla, marcala agotada en Stock)
      const fila = el('form', { class: 'pr-item', novalidate: true, dataset: { nombre: n } }, el('span', null, n, nota), el('div', { class: 'pr-acciones' }, '$', campo, guardar, n.startsWith('Mejora') ? null : ver));
      const f = { fila, campo, guardar, ver, nota, tocado: false };
      campo.addEventListener('input', () => { f.tocado = true; });
      fila.addEventListener('submit', e => { e.preventDefault(); cambiarPrecio(n); });
      filasPrecio.set(n, f);
      return fila;
    });
    $('prLista').append(el('section', { class: 'caja' }, el('h3', null, grupo), ...filas));
  });
};
const errorCarta = e => (e && e.code === 'permission-denied'
  ? 'Firebase no lo permitió. Falta publicar las reglas de Precios en Firebase → Firestore → Reglas.'
  : 'No se pudo conectar. Revisá internet y volvé a entrar.');
const escucharCarta = () => {
  pararCarta(); armarCarta();
  $('prEstado').textContent = 'Cargando…';
  cartaBaja = fb.onSnapshot(refCarta(), { includeMetadataChanges: true }, snap => {
    const d = snap.exists() ? snap.data() : {};
    carta = { precios: d.precios || {}, ocultos: new Set(d.ocultos || []) }; cartaLista = true;
    pintarCarta();
    $('prError').textContent = '';
    $('prEstado').textContent = snap.metadata.hasPendingWrites ? 'Guardando… (todavía no llegó a la web)'
      : snap.metadata.fromCache ? 'Sin conexión: puede no estar al día.' : 'Al día';
  }, e => { console.error('[Z18 carta] No se pudo leer:', e); $('prEstado').textContent = ''; $('prError').textContent = errorCarta(e); });
};
function pararCarta() {
  if (cartaBaja) { cartaBaja(); cartaBaja = null; }
  carta = { precios: {}, ocultos: new Set() }; cartaLista = false;
  filasPrecio.forEach(f => { f.tocado = false; });
  pintarCarta();
}
const escribirCarta = async (datos, n) => {
  $('prError').textContent = '';
  try {
    await fb.setDoc(refCarta(), { ...datos, actualizadoEn: fb.serverTimestamp(), actualizadoPor: usuario.uid }, { merge: true });
    return true;
  } catch (e) {
    console.error('[Z18 carta] No se pudo guardar:', e);
    $('prError').textContent = errorCarta(e); avisar(`No se pudo cambiar «${n}»`, true);
    return false;
  }
};
const cambiarPrecio = async n => {
  const f = filasPrecio.get(n), nuevo = Number(f.campo.value), antes = precioDe(n);
  if (!usuario || !cartaLista) return;
  if (!Number.isInteger(nuevo) || nuevo < 1 || nuevo > 100000) { avisar('El precio tiene que ser un número entero mayor que 0', true); return; }
  if (nuevo === antes) { f.tocado = false; return; }
  if (!window.confirm(`${n}: ¿cambiar de ${dinero(antes)} a ${dinero(nuevo)}?`)) { f.tocado = false; f.campo.value = antes; return; }
  f.tocado = false;
  if (await escribirCarta({ precios: { [n]: nuevo === PRECIO_ORIGINAL[n] ? fb.deleteField() : nuevo } }, n)) avisar(`${n}: ahora ${dinero(nuevo)}`);
};
const cambiarVisible = n => {
  if (!usuario || !cartaLista) return;
  const ocultar = !carta.ocultos.has(n);
  if (ocultar && !window.confirm(`¿Ocultar «${n}» de la web?`)) return;
  escribirCarta({ ocultos: (ocultar ? fb.arrayUnion : fb.arrayRemove)(n) }, n);
};

// ───────────────────────── Productos nuevos ─────────────────────────
// config/nuevos = { productos: { id: { nombre, categoria, precio, descripcion, oculto, creado, fotoV } } } · la foto va aparte en fotos_productos/{id}.
// El nombre no se puede cambiar después (stock y carritos lo usan para reconocerlo): para renombrar, se borra y se crea de nuevo.
const SECCIONES = [['burgers', 'Hamburguesas'], ['combos', 'Combos'], ['milas', 'Milanesas al plato'], ['pizzas', 'Pizzas'], ['promos', 'Promos de pizza'],
                   ['kids', 'Menú de Reclutas'], ['minutas', 'Minutas'], ['drinks', 'Bebidas'], ['extras', 'Extras']];
const MAX_NUEVOS = 20, MAX_FOTO = 180000;
const NOMBRE_OK = /^[\p{L}\p{N} .,'()+\-\/!¡¿?°%]{2,60}$/u;          // la misma regla que usa la web (app.js)
let nuevos = {}, nuevosBaja = null, nuevosListos = false, editando = null, fotoElegida = '', fotoSeq = 0, guardandoNuevo = false;
const refNuevos = () => fb.doc(fb.db, 'config', 'nuevos');
const refFoto = id => fb.doc(fb.db, 'fotos_productos', id);
const firma = () => ({ actualizadoEn: fb.serverTimestamp(), actualizadoPor: usuario.uid });
SECCIONES.forEach(([v, t]) => $('nvCategoria').append(el('option', { value: v }, t)));

// La foto se achica en el propio dispositivo antes de subirla (recorte 16:10, como las tarjetas de la web)
const prepararFoto = async archivo => {
  const url = URL.createObjectURL(archivo);
  try {
    const img = new Image(); img.src = url; await img.decode();
    for (const [ancho, calidad] of [[800, .8], [800, .65], [640, .65], [480, .6]]) {
      const c = document.createElement('canvas'); c.width = ancho; c.height = Math.round(ancho * 10 / 16);
      const g = c.getContext('2d'), k = Math.max(c.width / img.naturalWidth, c.height / img.naturalHeight), w = img.naturalWidth * k, h = img.naturalHeight * k;
      g.fillStyle = '#161820'; g.fillRect(0, 0, c.width, c.height);
      g.drawImage(img, (c.width - w) / 2, (c.height - h) / 2, w, h);
      let datos = c.toDataURL('image/webp', calidad);
      if (!datos.startsWith('data:image/webp')) datos = c.toDataURL('image/jpeg', calidad);   // hay navegadores que no generan WebP
      if (datos.length <= MAX_FOTO) return datos;
    }
    throw new Error('La foto quedó demasiado pesada');
  } finally { URL.revokeObjectURL(url); }
};
const verFoto = datos => { $('nvVista').hidden = !datos; if (datos) $('nvVista').src = datos; else $('nvVista').removeAttribute('src'); };
const puedeGuardar = () => { $('nvGuardar').disabled = !nuevosListos || guardandoNuevo; };
$('nvFoto').addEventListener('change', async () => {
  const mia = ++fotoSeq, archivo = $('nvFoto').files[0];
  fotoElegida = ''; verFoto(''); $('nvError').textContent = '';
  if (!archivo) return;
  guardandoNuevo = true; puedeGuardar();                 // mientras se procesa no se puede guardar sin la foto
  try {
    const datos = await prepararFoto(archivo);
    if (mia === fotoSeq) { fotoElegida = datos; verFoto(datos); }
  } catch (e) {
    console.error('[Z18 nuevos] Foto:', e);
    if (mia === fotoSeq) { $('nvFoto').value = ''; $('nvError').textContent = 'No se pudo usar esa foto. Probá con otra (JPG o PNG).'; }
  } finally { if (mia === fotoSeq) { guardandoNuevo = false; puedeGuardar(); } }
});
const limpiarForm = () => {
  editando = null; fotoElegida = ''; fotoSeq++; guardandoNuevo = false;
  $('formNuevo').reset(); verFoto(''); $('nvError').textContent = '';
  $('nvNombre').disabled = false; $('nvCancelar').hidden = true;
  $('nvTitulo').textContent = 'Crear producto'; $('nvGuardar').textContent = 'Crear producto';
  puedeGuardar();
};
$('nvCancelar').addEventListener('click', limpiarForm);
const errorNuevos = e => (e && e.code === 'permission-denied'
  ? 'Firebase no lo permitió. Falta publicar las reglas de Productos nuevos en Firebase → Firestore → Reglas.'
  : 'No se pudo conectar. Revisá internet e intentá de nuevo.');
const idNuevo = () => 'p' + Array.from(crypto.getRandomValues(new Uint8Array(10)), x => 'abcdefghijklmnopqrstuvwxyz0123456789'[x % 36]).join('');
const validarNuevo = (nombre, precio) => {
  if (!editando) {
    if (!NOMBRE_OK.test(nombre) || /\(canje \d+ Puntos Z\)$/.test(nombre)) return 'El nombre tiene que tener de 2 a 60 letras o números, sin símbolos como & < > " : (usá «y» en vez de «&»).';
    const usados = [...Object.keys(PRECIO_ORIGINAL), ...Object.values(nuevos).map(p => p.nombre)].map(n => n.toLowerCase());
    if (usados.includes(nombre.toLowerCase()) || nombre in {}) return 'Ya existe un producto con ese nombre.';
    if (Object.keys(nuevos).length >= MAX_NUEVOS) return `Llegaste al máximo de ${MAX_NUEVOS} productos nuevos. Borrá alguno.`;
  }
  if (!Number.isInteger(precio) || precio < 1 || precio > 100000) return 'El precio tiene que ser un número entero mayor que 0.';
  return '';
};
$('formNuevo').addEventListener('submit', async e => {
  e.preventDefault();
  if (!usuario || !nuevosListos || guardandoNuevo) return;
  const id = editando || idNuevo(), antes = editando ? nuevos[editando] : null;
  if (editando && !antes) { limpiarForm(); return; }
  const nombre = antes ? antes.nombre : $('nvNombre').value.replace(/\s+/g, ' ').trim(), precio = Number($('nvPrecio').value);
  const error = validarNuevo(nombre, precio);
  $('nvError').textContent = error;
  if (error) return;
  if (antes && precio !== antes.precio && !window.confirm(`${nombre}: ¿cambiar de ${dinero(antes.precio)} a ${dinero(precio)}?`)) return;
  const producto = {
    nombre, precio, categoria: $('nvCategoria').value, descripcion: $('nvDesc').value.replace(/[<>&"`\\]/g, '').replace(/\s+/g, ' ').trim(),
    oculto: antes ? !!antes.oculto : false, creado: antes ? antes.creado : Date.now(), fotoV: fotoElegida ? Date.now() : antes ? antes.fotoV || 0 : 0
  };
  guardandoNuevo = true; puedeGuardar(); $('nvGuardar').textContent = 'Guardando…';
  try {
    const lote = fb.writeBatch(fb.db);                    // producto y foto se guardan juntos o no se guarda nada
    if (fotoElegida) lote.set(refFoto(id), { foto: fotoElegida, ...firma() });
    lote.set(refNuevos(), { productos: { [id]: producto }, ...firma() }, { merge: true });
    await conTiempo(lote.commit());
    avisar(antes ? `«${nombre}» actualizado` : `«${nombre}» creado`);
    limpiarForm();
  } catch (err) {
    console.error('[Z18 nuevos] No se pudo guardar:', err);
    guardandoNuevo = false; puedeGuardar();
    $('nvGuardar').textContent = editando ? 'Guardar cambios' : 'Crear producto';
    $('nvError').textContent = err && err.code === 'timeout' ? 'Firebase no respondió. Antes de repetirlo, fijate si ya aparece en la lista.' : errorNuevos(err);
  }
});
const editarNuevo = id => {
  const p = nuevos[id];
  if (!p) return;
  limpiarForm(); editando = id;
  $('nvNombre').value = p.nombre; $('nvNombre').disabled = true; $('nvCategoria').value = p.categoria; $('nvPrecio').value = p.precio; $('nvDesc').value = p.descripcion || '';
  $('nvTitulo').textContent = `Editar: ${p.nombre}`; $('nvGuardar').textContent = 'Guardar cambios'; $('nvCancelar').hidden = false;
  $('formNuevo').scrollIntoView({ block: 'start' });
};
const ocultarNuevo = async id => {
  const p = nuevos[id];
  if (!p || !usuario) return;
  try { await fb.setDoc(refNuevos(), { productos: { [id]: { oculto: !p.oculto } }, ...firma() }, { merge: true }); }
  catch (e) { console.error('[Z18 nuevos]', e); avisar(errorNuevos(e), true); }
};
const borrarNuevo = async id => {
  const p = nuevos[id];
  if (!p || !usuario || !window.confirm(`¿Borrar «${p.nombre}» para siempre?`)) return;
  try {
    const lote = fb.writeBatch(fb.db);
    lote.set(refNuevos(), { productos: { [id]: fb.deleteField() }, ...firma() }, { merge: true });
    lote.delete(refFoto(id));
    lote.set(refStock(), { agotados: fb.arrayRemove(p.nombre), ...firma() }, { merge: true });   // que no vuelva «agotado» si se crea otra vez
    await lote.commit();
    if (editando === id) limpiarForm();
  } catch (e) { console.error('[Z18 nuevos]', e); avisar(errorNuevos(e), true); }
};
const pintarNuevos = () => {
  const lista = Object.entries(nuevos).sort((a, b) => a[1].creado - b[1].creado);
  const titulo = Object.fromEntries(SECCIONES);
  $('nvLista').replaceChildren(...lista.map(([id, p]) => el('div', { class: 'pr-item' + (p.oculto ? ' oculto' : ''), dataset: { nombre: p.nombre } },
    el('span', null, p.nombre, el('small', { class: 'suave' }, `${titulo[p.categoria] || p.categoria} · ${dinero(p.precio)}${p.oculto ? ' · oculto' : ''}`)),
    el('div', { class: 'pr-acciones' },
      el('button', { type: 'button', class: 'btn chico', onclick: () => editarNuevo(id) }, 'Editar'),
      el('button', { type: 'button', class: 'btn chico', onclick: () => ocultarNuevo(id) }, p.oculto ? 'Mostrar' : 'Ocultar'),
      el('button', { type: 'button', class: 'btn chico peligro', onclick: () => borrarNuevo(id) }, 'Borrar')))));
  // grupo «Productos nuevos» en la pestaña Stock
  botonesStock.forEach((b, n) => { if (!Object.prototype.hasOwnProperty.call(PRECIO_ORIGINAL, n)) botonesStock.delete(n); });
  const grupo = $('stNuevos'); if (grupo) grupo.remove();
  if (!lista.length) return;
  const botones = lista.map(([, p]) => {
    const b = el('button', { type: 'button', class: 'st-item', 'aria-pressed': 'false', disabled: !stockListo, onclick: () => cambiarStock(p.nombre) }, el('span', null, p.nombre), el('b', null, '…'));
    botonesStock.set(p.nombre, b);
    return b;
  });
  $('stLista').prepend(el('section', { class: 'caja', id: 'stNuevos' }, el('h3', null, 'Productos nuevos'), ...botones));
  if (stockListo) pintarStock();
};
const escucharNuevos = () => {
  pararNuevos();
  $('nvEstado').textContent = 'Cargando…';
  nuevosBaja = fb.onSnapshot(refNuevos(), { includeMetadataChanges: true }, snap => {
    nuevos = (snap.exists() && snap.data().productos) || {}; nuevosListos = true;
    pintarNuevos(); puedeGuardar(); pintarIng();
    const n = Object.keys(nuevos).length;
    $('nvEstado').textContent = snap.metadata.hasPendingWrites ? 'Guardando… (todavía no llegó a la web)'
      : snap.metadata.fromCache ? 'Sin conexión: puede no estar al día.' : n ? `${n} de ${MAX_NUEVOS}` : 'Todavía no creaste ninguno.';
  }, e => { console.error('[Z18 nuevos] No se pudo leer:', e); $('nvEstado').textContent = errorNuevos(e); });
};
function pararNuevos() {
  if (nuevosBaja) { nuevosBaja(); nuevosBaja = null; }
  nuevos = {}; nuevosListos = false; limpiarForm(); pintarNuevos();
}

// ───────────────────────── Avisos y ofertas (Actualización 4) ─────────────────────────
// config/avisos = { avisos: { id: { titulo, texto, hasta, creado } } } · config/ofertas = { ofertas: { id: { nombre, precio, hasta, creado } } }
// hasta = instante (ms) en que se apaga solo; 0 = sin fecha. La web ignora lo vencido; acá se limpia al crear algo nuevo.
const MAX_AVISOS = 10, MAX_OFERTAS = 20;
let avisosCfg = {}, ofertasCfg = {}, avisosBaja = null, ofertasBaja = null, avOk = false, ofOk = false, guardandoPromo = false;
const refAvisos = () => fb.doc(fb.db, 'config', 'avisos'), refOfertas = () => fb.doc(fb.db, 'config', 'ofertas');
const cuando = ms => (ms ? new Date(ms).toLocaleString('es-UY', { dateStyle: 'short', timeStyle: 'short' }) : 'sin fecha de fin');
const idDe = pref => pref + Array.from(crypto.getRandomValues(new Uint8Array(10)), x => 'abcdefghijklmnopqrstuvwxyz0123456789'[x % 36]).join('');
const leerFecha = v => (v ? new Date(v).getTime() : 0);                 // '' = sin fecha; fecha rota = NaN
const fechaOk = (t, ahora, obligatoria) => (t ? Number.isFinite(t) && t > ahora && t <= ahora + 366 * 864e5 : !obligatoria);
const errorPromo = e => (e && e.code === 'permission-denied'
  ? 'Firebase no lo permitió. Falta publicar las reglas de Avisos y ofertas en Firebase → Firestore → Reglas.'
  : 'No se pudo conectar. Revisá internet e intentá de nuevo.');
const puedePromo = () => { $('avGuardar').disabled = !avOk || guardandoPromo; $('ofGuardar').disabled = !ofOk || guardandoPromo; };
Object.keys(PRECIO_ORIGINAL).filter(n => !n.startsWith('Mejora')).forEach(n => $('ofProducto').append(el('option', { value: n }, n)));
const notaOferta = () => { const n = $('ofProducto').value; $('ofActual').textContent = n ? `Precio actual: ${dinero(precioDe(n))}` : ''; };
$('ofProducto').addEventListener('change', notaOferta); notaOferta();

const guardarPromo = async (ref, campo, id, dato, vencidos, boton, textoBoton, errorEl, form) => {
  guardandoPromo = true; puedePromo(); boton.textContent = 'Guardando…';
  try {
    const mapa = { [id]: dato };
    vencidos.forEach(v => { mapa[v] = fb.deleteField(); });
    await conTiempo(fb.setDoc(ref, { [campo]: mapa, ...firma() }, { merge: true }));
    form.reset(); notaOferta(); avisar('Listo: ya está en la web');
  } catch (e) {
    console.error('[Z18 promos]', e);
    errorEl.textContent = e && e.code === 'timeout' ? 'Firebase no respondió. Antes de repetirlo, fijate si ya aparece en la lista.' : errorPromo(e);
  } finally { guardandoPromo = false; boton.textContent = textoBoton; puedePromo(); }
};
const vencidosDe = (cfg, ahora) => Object.entries(cfg).filter(([, v]) => v.hasta && v.hasta <= ahora).map(([id]) => id);

$('formAviso').addEventListener('submit', e => {
  e.preventDefault();
  if (!usuario || !avOk || guardandoPromo) return;
  const titulo = $('avTit').value.replace(/\s+/g, ' ').trim(), texto = $('avTexto').value.replace(/\s+/g, ' ').trim(), hasta = leerFecha($('avHasta').value), ahora = Date.now();
  const venc = vencidosDe(avisosCfg, ahora), vigentes = Object.keys(avisosCfg).length - venc.length;
  const error = titulo.length < 2 || titulo.length > 60 ? 'El título tiene que tener de 2 a 60 letras.'
    : texto.length > 200 ? 'El texto puede tener hasta 200 letras.'
    : !fechaOk(hasta, ahora, false) ? 'La fecha de fin tiene que ser futura (y dentro de un año).'
    : vigentes >= MAX_AVISOS ? `Ya hay ${MAX_AVISOS} avisos activos. Apagá alguno.` : '';
  $('avError').textContent = error;
  if (!error) guardarPromo(refAvisos(), 'avisos', idDe('a'), { titulo, texto, hasta, creado: ahora }, venc, $('avGuardar'), 'Publicar aviso', $('avError'), $('formAviso'));
});
$('formOferta').addEventListener('submit', e => {
  e.preventDefault();
  if (!usuario || !ofOk || guardandoPromo) return;
  const nombre = $('ofProducto').value, precio = Number($('ofPrecio').value), hasta = leerFecha($('ofHasta').value), ahora = Date.now();
  const venc = vencidosDe(ofertasCfg, ahora), vigentes = Object.entries(ofertasCfg).filter(([id]) => !venc.includes(id));
  const error = !(nombre in PRECIO_ORIGINAL) ? 'Elegí un producto.'
    : !Number.isInteger(precio) || precio < 1 ? 'El precio tiene que ser un número entero mayor que 0.'
    : precio >= precioDe(nombre) ? `La oferta tiene que ser menor al precio actual (${dinero(precioDe(nombre))}).`
    : !hasta || !fechaOk(hasta, ahora, true) ? 'Elegí cuándo termina la oferta (una fecha futura, dentro de un año).'
    : vigentes.some(([, v]) => v.nombre === nombre) ? 'Ese producto ya tiene una oferta activa. Apagala primero.'
    : vigentes.length >= MAX_OFERTAS ? `Ya hay ${MAX_OFERTAS} ofertas activas. Apagá alguna.` : '';
  $('ofError').textContent = error;
  if (!error) guardarPromo(refOfertas(), 'ofertas', idDe('o'), { nombre, precio, hasta, creado: ahora }, venc, $('ofGuardar'), 'Activar oferta', $('ofError'), $('formOferta'));
});
const apagarPromo = async (ref, campo, id, que) => {
  if (!usuario || !window.confirm(`¿Apagar ${que}?`)) return;
  try { await conTiempo(fb.setDoc(ref, { [campo]: { [id]: fb.deleteField() }, ...firma() }, { merge: true })); }
  catch (e) { console.error('[Z18 promos]', e); avisar(errorPromo(e), true); }
};
const pintarPromos = () => {
  const ahora = Date.now();
  const fila = (id, titulo, detalle, vencido, ref, campo, que) => el('div', { class: 'pr-item' + (vencido ? ' oculto' : ''), dataset: { id } },
    el('span', null, titulo, el('small', { class: 'suave' }, vencido ? `${detalle} · vencido` : detalle)),
    el('div', { class: 'pr-acciones' }, el('button', { type: 'button', class: 'btn chico peligro', onclick: () => apagarPromo(ref, campo, id, que) }, vencido ? 'Quitar' : 'Apagar')));
  $('avLista').replaceChildren(...Object.entries(avisosCfg).sort((a, b) => b[1].creado - a[1].creado).map(([id, v]) =>
    fila(id, v.titulo, `hasta: ${cuando(v.hasta)}`, v.hasta && v.hasta <= ahora, refAvisos(), 'avisos', `el aviso «${v.titulo}»`)));
  $('ofLista').replaceChildren(...Object.entries(ofertasCfg).sort((a, b) => a[1].creado - b[1].creado).map(([id, v]) =>
    fila(id, v.nombre, `${dinero(v.precio)} (antes ${dinero(precioDe(v.nombre) || 0)}) · hasta ${cuando(v.hasta)}`, v.hasta <= ahora, refOfertas(), 'ofertas', `la oferta de «${v.nombre}»`)));
};
const estadoPromo = (snap, n, max, vacio) => (snap.metadata.hasPendingWrites ? 'Guardando… (todavía no llegó a la web)' : snap.metadata.fromCache ? 'Sin conexión: puede no estar al día.' : n ? `${n} de ${max}` : vacio);
function escucharAvisos() {
  pararAvisos();
  $('avEstado').textContent = $('ofEstado').textContent = 'Cargando…';
  avisosBaja = fb.onSnapshot(refAvisos(), { includeMetadataChanges: true }, snap => {
    avisosCfg = (snap.exists() && snap.data().avisos) || {}; avOk = true; pintarPromos(); puedePromo();
    $('avEstado').textContent = estadoPromo(snap, Object.keys(avisosCfg).length, MAX_AVISOS, 'No hay avisos.');
  }, e => { console.error('[Z18 avisos]', e); $('avEstado').textContent = errorPromo(e); });
  ofertasBaja = fb.onSnapshot(refOfertas(), { includeMetadataChanges: true }, snap => {
    ofertasCfg = (snap.exists() && snap.data().ofertas) || {}; ofOk = true; pintarPromos(); puedePromo();
    $('ofEstado').textContent = estadoPromo(snap, Object.keys(ofertasCfg).length, MAX_OFERTAS, 'No hay ofertas.');
  }, e => { console.error('[Z18 ofertas]', e); $('ofEstado').textContent = errorPromo(e); });
}
function pararAvisos() {
  if (avisosBaja) { avisosBaja(); avisosBaja = null; }
  if (ofertasBaja) { ofertasBaja(); ofertasBaja = null; }
  avisosCfg = {}; ofertasCfg = {}; avOk = ofOk = false; guardandoPromo = false;
  $('formAviso').reset(); $('formOferta').reset(); $('avError').textContent = $('ofError').textContent = '';
  pintarPromos(); puedePromo();
}

// ───────────────────────── Resumen de ventas (Actualización 5) ─────────────────────────
// Lee los pedidos del período (solo el personal puede) y los suma acá, sin guardar nada. Los días se cuentan en hora de Uruguay (UTC-3, sin horario de verano).
const UY_MS = 3 * 3600e3, DIA_RS = 864e5, MAX_RESUMEN = 1000;
const inicioDiaUY = ms => Math.floor((ms - UY_MS) / DIA_RS) * DIA_RS + UY_MS;
const PERIODOS_RS = {
  hoy: ['Hoy', h => [h, h + DIA_RS]], ayer: ['Ayer', h => [h - DIA_RS, h]],
  sem: ['Últimos 7 días', h => [h - 6 * DIA_RS, h + DIA_RS]], mes: ['Últimos 30 días', h => [h - 29 * DIA_RS, h + DIA_RS]]
};
let rsPeriodo = 'hoy', rsSeq = 0;
const DIAS_CORTO = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const fila_rs = (titulo, detalle, pct) => el('div', { class: 'rs-fila' }, el('div', null, el('span', null, titulo), el('small', null, detalle)), el('div', { class: 'rs-barra' }, el('i', { style: `width:${Math.max(0, Math.min(100, pct))}%` })));
// ── Actualización 10: plata por producto, cierre y descargas ──
// Los pedidos guardan «2 x Smash» sin precio: la plata por producto es un cálculo con los precios de hoy (carta + productos nuevos). Lo que no se reconoce no suma.
let rsUltima = null, rsOrden = 'cant';
const precioProducto = n => {
  const p = (carta.precios && carta.precios[n]) || PRECIO_ORIGINAL[n];
  if (Number.isFinite(p) && p > 0) return p;
  const x = Object.values(nuevos || {}).find(v => v && v.nombre === n);
  return x && Number.isFinite(x.precio) && x.precio > 0 ? x.precio : null;
};
const estadisticaProductos = validos => {
  const prod = new Map();
  validos.forEach(o => o.items.forEach(t => {
    const m = /^(\d{1,3}) x (.+)$/.exec(t), n = m ? m[2] : t, q = m ? Number(m[1]) : 1, pr = precioProducto(n), c = prod.get(n) || { q: 0, v: 0, sinPrecio: pr === null };
    c.q += q; if (pr !== null) c.v += q * pr; prod.set(n, c);
  }));
  return prod;
};
const topProductos = (prod, orden) => [...prod].sort((a, b) => (orden === 'plata' ? (b[1].v - a[1].v) || (b[1].q - a[1].q) : (b[1].q - a[1].q)) || (a[0] < b[0] ? -1 : 1));
const pintarTopProductos = () => {
  if (!rsUltima) return;
  const top = topProductos(rsUltima.prod, rsOrden).slice(0, 10), ref = rsOrden === 'plata' ? Math.max(1, ...top.map(([, c]) => c.v)) : Math.max(1, ...top.map(([, c]) => c.q));
  $('rsProductos').replaceChildren(...(top.length ? top.map(([n, c]) => fila_rs(n, `${c.q} u.${c.sinPrecio && !c.v ? '' : ` · ≈ ${dinero(c.v)}`}`, (rsOrden === 'plata' ? c.v : c.q) / ref * 100)) : [el('p', { class: 'suave chico' }, 'Todavía no hay pedidos en este período.')]));
  const est = [...rsUltima.prod.values()].reduce((s, c) => s + c.v, 0);
  $('rsNotaProd').textContent = top.length ? `La plata por producto es aproximada (precios de hoy): suma ≈ ${dinero(est)} de ${dinero(rsUltima.ventas)} vendidos. La diferencia puede ser envío, ofertas, canjes o cambios de precio.` : '';
  document.querySelectorAll('#rsOrden [data-ord]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ord === rsOrden)));
};
$('rsOrden').addEventListener('click', e => { const b = e.target.closest('button[data-ord]'); if (b) { rsOrden = b.dataset.ord; pintarTopProductos(); } });
const fechaUY = ms => { const d = new Date(ms - UY_MS), p = n => String(n).padStart(2, '0'); return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`; };
const horaUY = ms => { const d = new Date(ms - UY_MS), p = n => String(n).padStart(2, '0'); return `${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`; };
const celdaCsv = v => { let t = String(v ?? ''); if (/^[=+\-@\t\r]/.test(t)) t = "'" + t; return /[;"\r\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
const filaCsv = a => a.map(celdaCsv).join(';');
const nombreArchivo = base => `z18-${base}-${PERIODOS_RS[rsPeriodo][0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${fechaUY(Date.now()).replace(/\//g, '-')}.csv`;
const descargarCsv = (nombre, filas) => {
  const url = URL.createObjectURL(new Blob(['﻿' + filas.join('\r\n') + '\r\n'], { type: 'text/csv;charset=utf-8' }));   // BOM: Excel respeta tildes; «;» como separador (Excel en español)
  const a = el('a', { href: url, download: nombre }); document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
};
const textoCierre = () => {
  const r = rsUltima, v = r.validos;
  const [desde, hasta] = PERIODOS_RS[rsPeriodo][1](inicioDiaUY(Date.now())), unDia = rsPeriodo === 'hoy' || rsPeriodo === 'ayer';
  const rango = unDia ? fechaUY(desde) : `${fechaUY(desde)} al ${fechaUY(hasta - 1)}`;
  const sin = v.filter(o => ['pendiente', 'preparando', 'listo'].includes(o.estado)).length;
  const lineas = [`Cierre Z18 · ${PERIODOS_RS[rsPeriodo][0]} (${rango})`, `Ventas: ${dinero(r.ventas)}`, `Pedidos: ${v.length} (entregados ${r.entregados}, cancelados ${r.cancelados})`,
    `Pedido promedio: ${dinero(v.length ? Math.round(r.ventas / v.length) : 0)}`, `Delivery: ${v.filter(o => o.tipo === 'delivery').length} · Retiro: ${v.filter(o => o.tipo === 'retiro').length}`];
  if (sin) lineas.push(`⚠️ Todavía sin entregar: ${sin}`);
  const top = topProductos(r.prod, 'cant').slice(0, 5);
  if (top.length) { lineas.push('Más pedidos:'); top.forEach(([n, c]) => lineas.push(`- ${n}: ${c.q} u.`)); }
  return lineas.join('\n');
};
const pintarCierre = () => {
  const ok = !!rsUltima;
  $('rsCierreTxt').value = ok ? textoCierre() : '';
  ['rsCopiar', 'rsCsvPedidos', 'rsCsvProductos'].forEach(id => { $(id).disabled = !ok; });
  $('rsWhatsApp').setAttribute('aria-disabled', String(!ok)); $('rsWhatsApp').href = ok ? 'https://wa.me/?text=' + encodeURIComponent($('rsCierreTxt').value) : '#';
  $('rsAvisoCierre').textContent = '';
};
$('rsCopiar').addEventListener('click', async () => {
  const t = $('rsCierreTxt');
  try { await navigator.clipboard.writeText(t.value); $('rsAvisoCierre').textContent = 'Copiado.'; }
  catch (e) { t.select(); $('rsAvisoCierre').textContent = document.execCommand && document.execCommand('copy') ? 'Copiado.' : 'No se pudo copiar: tocá el texto y copialo a mano.'; }
});
$('rsCsvPedidos').addEventListener('click', () => {
  if (!rsUltima) return;
  const filas = [filaCsv(['Fecha', 'Hora', 'Pedido', 'Estado', 'Tipo', 'Total', 'Productos'])];
  [...rsUltima.lista].sort((a, b) => a.creado - b.creado).forEach(o => filas.push(filaCsv([fechaUY(o.creado), horaUY(o.creado), o.ref, o.estado, o.tipo, o.total, o.items.join(' | ')])));
  descargarCsv(nombreArchivo('pedidos'), filas);
  $('rsAvisoCierre').textContent = 'Incluye los cancelados (columna Estado). No lleva nombres, teléfonos ni direcciones.';
});
$('rsCsvProductos').addEventListener('click', () => {
  if (!rsUltima) return;
  const filas = [filaCsv(['Producto', 'Unidades', 'Importe aproximado'])];
  topProductos(rsUltima.prod, 'cant').forEach(([n, c]) => filas.push(filaCsv([n, c.q, c.sinPrecio && !c.v ? '' : c.v])));
  descargarCsv(nombreArchivo('productos'), filas);
  $('rsAvisoCierre').textContent = 'Sin cancelados. El importe es aproximado (precios de hoy).';
});
const pintarResumen = (lista, parcial) => {
  const validos = lista.filter(o => o.estado !== 'cancelado'), cancelados = lista.length - validos.length;
  const ventas = validos.reduce((s, o) => s + o.total, 0), entregados = validos.filter(o => o.estado === 'entregado').length;
  $('rsNumeros').replaceChildren(...[[dinero(ventas), 'Ventas'], [String(validos.length), 'Pedidos'], [dinero(validos.length ? Math.round(ventas / validos.length) : 0), 'Pedido promedio'], [String(entregados), 'Entregados'], [String(cancelados), 'Cancelados']]
    .map(([v, t]) => el('div', { class: 'rs-num' }, el('b', null, v), el('span', null, t))));
  const prod = estadisticaProductos(validos);
  rsUltima = { lista, validos, ventas, entregados, cancelados, prod };
  pintarTopProductos();
  const porHora = rsPeriodo === 'hoy' || rsPeriodo === 'ayer', cub = new Map();
  if (!porHora) { const [d, h] = PERIODOS_RS[rsPeriodo][1](inicioDiaUY(Date.now())); for (let t = d; t < h; t += DIA_RS) cub.set(t, { n: 0, v: 0 }); }
  validos.forEach(o => { const k = porHora ? new Date(o.creado - UY_MS).getUTCHours() : inicioDiaUY(o.creado), c = cub.get(k) || { n: 0, v: 0 }; c.n++; c.v += o.total; cub.set(k, c); });
  const filas = [...cub].sort((a, b) => a[0] - b[0]), max = Math.max(1, ...filas.map(([, c]) => c.v));
  $('rsGraficoTitulo').textContent = porHora ? 'Ventas por hora' : 'Ventas por día';
  $('rsGrafico').replaceChildren(...(filas.length ? filas.map(([k, c]) => {
    const f = porHora ? `${String(k).padStart(2, '0')} h` : (d => `${DIAS_CORTO[d.getUTCDay()]} ${d.getUTCDate()}/${d.getUTCMonth() + 1}`)(new Date(k - UY_MS));
    return fila_rs(f, `${c.n} ped. · ${dinero(c.v)}`, c.v / max * 100);
  }) : [el('p', { class: 'suave chico' }, 'Todavía no hay pedidos en este período.')]));
  pintarCierre();
  $('rsEstado').textContent = `${PERIODOS_RS[rsPeriodo][0]} · actualizado ${hhmm(Date.now())}` + (parcial ? ` · Hay ${MAX_RESUMEN} pedidos o más: el resumen puede estar incompleto.` : '');
};
const limpiarResumen = texto => { rsUltima = null; pintarCierre(); $('rsNotaProd').textContent = ''; $('rsNumeros').replaceChildren(); $('rsProductos').replaceChildren(); $('rsGrafico').replaceChildren(); $('rsEstado').textContent = texto || ''; };
async function cargarResumen() {
  if (!usuario) return;
  const mia = ++rsSeq, [desde, hasta] = PERIODOS_RS[rsPeriodo][1](inicioDiaUY(Date.now()));
  $('rsEstado').textContent = 'Cargando…'; $('rsActualizar').disabled = true;
  try {
    const snap = await conTiempo(fb.getDocs(fb.query(fb.collection(fb.db, 'pedidos'), fb.where('createdAt', '>=', fb.Timestamp.fromMillis(desde)), fb.where('createdAt', '<', fb.Timestamp.fromMillis(hasta)), fb.orderBy('createdAt', 'desc'), fb.limit(MAX_RESUMEN))));
    if (mia !== rsSeq) return;
    pintarResumen(snap.docs.map(d => normalizar(d.id, d.data({ serverTimestamps: 'estimate' }))).filter(o => o.creado), snap.docs.length >= MAX_RESUMEN);
  } catch (e) {
    if (mia !== rsSeq) return;
    console.error('[Z18 resumen]', e);
    limpiarResumen(e && e.code === 'permission-denied' ? 'Firebase no dejó leer los pedidos.' : 'No se pudo cargar. Revisá internet y tocá Actualizar.');
  } finally { if (mia === rsSeq) $('rsActualizar').disabled = false; }
}
function pararResumen() { rsSeq++; rsPeriodo = 'hoy'; rsOrden = 'cant'; document.querySelectorAll('#rsOrden [data-ord]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ord === 'cant'))); limpiarResumen(''); document.querySelectorAll('#rsPeriodos [data-per]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.per === 'hoy'))); $('rsActualizar').disabled = false; }
$('rsPeriodos').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.per) { rsPeriodo = b.dataset.per; document.querySelectorAll('#rsPeriodos [data-per]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); }
  cargarResumen();
});

// ───────────────────────── Tiempo estimado de entrega (Actualización 6) ─────────────────────────
// config/entrega = { activo, clave, lat, lng, baseMin, porPedidoMin, margenMin, maxKm } · config/cocina = { activos } (lo publica este panel mientras está abierto)
const POR_DEFECTO_ENTREGA = { activo: false, proveedor: 'ors', clave: '', lat: '', lng: '', baseMin: 15, porPedidoMin: 3, margenMin: 5, maxKm: 15 };
let entregaCfg = { ...POR_DEFECTO_ENTREGA }, entregaBaja = null, entregaOk = false, entregaTocada = false, guardandoEntrega = false;
let cocinaTimer = 0, cocinaTic = 0, cocinaUltimo = -1, cocinaLatido = 0;
const refEntrega = () => fb.doc(fb.db, 'config', 'entrega'), refCocina = () => fb.doc(fb.db, 'config', 'cocina');
const activosCocina = () => [...pedidos.values()].filter(o => o.estado === 'pendiente' || o.estado === 'preparando').length;
const textoCocina = () => { const n = activosCocina(), m = Math.min(90, (Number(entregaCfg.baseMin) || 0) + (Number(entregaCfg.porPedidoMin) || 0) * n); return `Ahora en cocina: ${n} pedido(s) · la cocina tardaría unos ${m} min.`; };
const errorEntrega = e => (e && e.code === 'permission-denied'
  ? 'Firebase no lo permitió. Falta publicar las reglas de Entrega en Firebase → Firestore → Reglas.'
  : 'No se pudo conectar. Revisá internet e intentá de nuevo.');
const etiquetaClave = () => { $('enClaveEt').textContent = $('enProveedor').value === 'google' ? 'Clave de Google Maps' : 'Clave de OpenRouteService'; };
$('enProveedor').addEventListener('change', etiquetaClave);
const llenarEntrega = () => {
  const c = entregaCfg;
  $('enActivo').checked = c.activo === true; $('enProveedor').value = c.proveedor === 'google' ? 'google' : 'ors'; etiquetaClave(); $('enClave').value = c.clave || '';
  $('enLat').value = c.lat === '' ? '' : String(c.lat); $('enLng').value = c.lng === '' ? '' : String(c.lng);
  $('enBase').value = c.baseMin; $('enPor').value = c.porPedidoMin; $('enMargen').value = c.margenMin; $('enKm').value = c.maxKm;
};
['enActivo', 'enProveedor', 'enClave', 'enLat', 'enLng', 'enBase', 'enPor', 'enMargen', 'enKm'].forEach(id => $(id).addEventListener('input', () => { entregaTocada = true; }));
const numeroEn = (id, lo, hi) => { const v = Number($(id).value.replace(',', '.')); return $(id).value.trim() !== '' && Number.isFinite(v) && v >= lo && v <= hi ? v : null; };
$('formEntrega').addEventListener('submit', async e => {
  e.preventDefault();
  if (!usuario || !entregaOk || guardandoEntrega) return;
  const activo = $('enActivo').checked, clave = $('enClave').value.trim(), proveedor = $('enProveedor').value === 'google' ? 'google' : 'ors';
  const lat = numeroEn('enLat', -35.5, -30), lng = numeroEn('enLng', -58.5, -53), baseMin = numeroEn('enBase', 0, 90), porPedidoMin = numeroEn('enPor', 0, 30), margenMin = numeroEn('enMargen', 0, 30), maxKm = numeroEn('enKm', 1, 60);
  const error = activo && proveedor === 'google' && !/^AIza[0-9A-Za-z_-]{35}$/.test(clave) ? 'La clave de Google Maps no parece válida (empieza con AIza y tiene 39 caracteres).'
    : activo && proveedor === 'ors' && !/^[A-Za-z0-9_=.\-]{20,200}$/.test(clave) ? 'La clave de OpenRouteService no parece válida. Copiala completa, sin espacios.'
    : activo && (lat === null || lng === null) ? 'Poné la latitud y la longitud del local (en Uruguay son números negativos, como -34.8 y -56.2).'
    : [baseMin, porPedidoMin, margenMin, maxKm].some(v => v === null) ? 'Revisá los minutos y la distancia: tienen que ser números dentro de los límites.' : '';
  $('enError').textContent = error;
  if (error) return;
  guardandoEntrega = true; $('enGuardar').disabled = true; $('enGuardar').textContent = 'Guardando…';
  try {
    await conTiempo(fb.setDoc(refEntrega(), { activo, proveedor, clave, lat: lat === null ? 0 : lat, lng: lng === null ? 0 : lng, baseMin, porPedidoMin, margenMin, maxKm, ...firma() }, { merge: true }));
    entregaTocada = false; avisar('Entrega guardada'); cocinaUltimo = -1; programarCocina();
  } catch (err) {
    console.error('[Z18 entrega]', err);
    $('enError').textContent = err && err.code === 'timeout' ? 'Firebase no respondió. Revisá si se guardó antes de repetirlo.' : errorEntrega(err);
  } finally { guardandoEntrega = false; $('enGuardar').disabled = !entregaOk; $('enGuardar').textContent = 'Guardar'; }
});
async function publicarCocina() {
  if (!usuario || !entregaOk || entregaCfg.activo !== true) return;
  const n = activosCocina(), ahora = Date.now();
  $('enCocina').textContent = textoCocina();
  if (n === cocinaUltimo && ahora - cocinaLatido < 5 * 60e3) return;      // sin cambios: solo se repite cada 5 minutos para decir «sigo abierto»
  cocinaUltimo = n; cocinaLatido = ahora;
  try { await conTiempo(fb.setDoc(refCocina(), { activos: Math.min(n, 200), actualizadoEn: fb.serverTimestamp(), actualizadoPor: usuario.uid })); }
  catch (e) { console.warn('[Z18 entrega] No se pudo publicar la carga de la cocina:', e); cocinaUltimo = -1; }
}
function programarCocina() { clearTimeout(cocinaTimer); cocinaTimer = setTimeout(publicarCocina, 2000); }
function escucharEntrega() {
  pararEntrega();
  $('enEstado').textContent = 'Cargando…';
  cocinaTic = setInterval(publicarCocina, 60000);
  entregaBaja = fb.onSnapshot(refEntrega(), { includeMetadataChanges: true }, snap => {
    const d = snap.exists() ? snap.data() : {};
    entregaCfg = { ...POR_DEFECTO_ENTREGA, ...d, lat: Number.isFinite(d.lat) && (d.activo || d.lat) ? d.lat : '', lng: Number.isFinite(d.lng) && (d.activo || d.lng) ? d.lng : '' };
    entregaOk = true;
    if (!entregaTocada) llenarEntrega();
    $('enGuardar').disabled = guardandoEntrega;
    $('enEstado').textContent = snap.metadata.hasPendingWrites ? 'Guardando…' : snap.metadata.fromCache ? 'Sin conexión: puede no estar al día.' : entregaCfg.activo ? 'Activado: se muestra en la web.' : 'Apagado: la web no muestra el tiempo.';
    $('enCocina').textContent = textoCocina();
    programarCocina();
  }, e => { console.error('[Z18 entrega]', e); $('enEstado').textContent = errorEntrega(e); });
}
function pararEntrega() {
  if (entregaBaja) { entregaBaja(); entregaBaja = null; }
  clearTimeout(cocinaTimer); clearInterval(cocinaTic); cocinaTic = 0; cocinaUltimo = -1;
  entregaCfg = { ...POR_DEFECTO_ENTREGA }; entregaOk = false; entregaTocada = false; guardandoEntrega = false;
  llenarEntrega(); $('enError').textContent = ''; $('enGuardar').disabled = true; $('enCocina').textContent = '';
}

// ───────────────────────── Ayuda integrada (Actualización 7) ─────────────────────────
// Cada sección tiene su cabecera («qué es y para qué sirve») y acá abajo el paso a paso. Todo el texto se arma con el() (sin HTML suelto).
const icono = id => {
  const NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg'), u = document.createElementNS(NS, 'use');
  s.setAttribute('class', 'ico'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false'); u.setAttribute('href', '#' + id); s.append(u);
  return s;
};
const AYUDA = [
  { modo: 'pedidos', icono: 'i-utensils', titulo: 'Pedidos', panel: null, breve: 'Ver en vivo los pedidos de la web y avanzarlos hasta la entrega.',
    sirve: 'Es la pantalla de la cocina: cada pedido que un cliente manda desde la web aparece solo, con lo que pidió, su dirección y sus notas.',
    pasos: ['Cuando llega un pedido nuevo suena una alerta y la tarjeta parpadea en «Pendiente».', 'Tocá el botón grande de la tarjeta para pasarlo a «En preparación», después a «Listo / En camino» y por último a «Entregado».', 'Con el botón de WhatsApp le escribís al cliente para avisarle o confirmar algo.', 'Para cancelar un pedido hay que tocar el botón dos veces, así no se cancela sin querer.'],
    ojo: 'Cambiar el estado no le manda ningún mensaje al cliente: si querés avisarle, usá el botón de WhatsApp. Dejá este panel abierto mientras el local trabaja y tocá «Activar sonido» al entrar.' },
  { modo: 'codigos', icono: 'i-ticket', titulo: 'Códigos', panel: 'panelCodigos', breve: 'Crear y controlar los códigos de Puntos Z.',
    sirve: 'Los clientes suman Puntos Z escribiendo un código en la web. Desde acá los creás, los buscás y los anulás.',
    pasos: ['Elegí el tipo de código y cuántos puntos da.', 'Tocá para crearlo y copiá el código que aparece.', 'Mandáselo al cliente por WhatsApp: cada código sirve una sola vez.', 'Con «Buscar» ves si un código ya se usó, y podés anularlo si te equivocaste.'],
    ojo: 'Un código anulado o ya usado no se puede volver a usar. Revisá bien los puntos antes de crearlo.' },
  { modo: 'stock', icono: 'i-utensils', titulo: 'Stock', panel: 'panelStock', breve: 'Marcar como agotado lo que se terminó.',
    sirve: 'Si te quedás sin algo, lo marcás agotado y los clientes ya no pueden agregarlo al pedido.',
    pasos: ['Buscá el producto en la lista (los que creaste en «Nuevos» están arriba).', 'Tocalo: pasa a «NO DISPONIBLE» y en la web aparece como «Agotado».', 'Cuando vuelva a haber, tocalo de nuevo para habilitarlo.'],
    ojo: 'El cambio llega a la web en aproximadamente 1 minuto. Si un cliente ya lo tenía en el carrito, la web se lo avisa.' },
  { modo: 'local', icono: 'i-store', titulo: 'Local', panel: 'panelLocal', breve: 'Abrir o cerrar el local a mano.',
    sirve: 'Por defecto la web abre y cierra sola según tus horarios. Acá podés cambiarlo a mano, por ejemplo si cerrás antes o abrís un día especial.',
    pasos: ['«Automático»: sigue los horarios de siempre.', '«Abierto»: la web toma pedidos aunque sea fuera de horario.', '«Cerrado»: la web no deja enviar pedidos.'],
    ojo: 'El cambio manual vuelve solo a «Automático» al día siguiente (a las 6:00 de la mañana).' },
  { modo: 'horarios', icono: 'i-clock', titulo: 'Horarios', panel: 'panelHorarios', breve: 'Cambiar los días y horas en que abrís.',
    sirve: 'La web dice «Abierto» o «Cerrado» según este horario. Acá lo cambiás sin tocar código, y podés marcar días especiales (feriados).',
    pasos: ['Tildá los días en que abrís y poné desde y hasta qué hora. Si cerrás de madrugada, poné esa hora (20:00 a 02:00).', 'Si en un día abrís dos veces (mediodía y noche), completá también el segundo turno.', 'Tocá «Guardar horario»: en aproximadamente 1 minuto lo ve la web.', 'Para un feriado, usá «Día especial»: elegí la fecha y si cerrás o abrís en otro horario.'],
    ojo: 'No cambia «Nuestros horarios» del pie de la web ni lo que ve Google: eso sigue como está escrito en la página. Para cerrar a último momento usá «Local».' },
  { modo: 'precios', icono: 'i-ticket', titulo: 'Precios', panel: 'panelPrecios', breve: 'Cambiar precios y ocultar productos de la carta.',
    sirve: 'Cambiás el precio de cualquier producto de la carta o lo escondés de la web sin tocar código.',
    pasos: ['Buscá el producto y escribí el precio nuevo.', 'Tocá para guardar y confirmá el cambio.', 'Con el botón del ojo ocultás el producto; tocalo otra vez para mostrarlo.'],
    ojo: 'Los productos creados en «Nuevos» se editan allá, no acá. Los precios nuevos también se ven en el carrito de quien ya estaba mirando la web.' },
  { modo: 'nuevos', icono: 'i-star', titulo: 'Nuevos', panel: 'panelNuevos', breve: 'Crear productos nuevos con foto.',
    sirve: 'Sumás un producto a la carta (nombre, sección, precio, descripción y foto) sin esperar una actualización de la web.',
    pasos: ['Completá el nombre, elegí la sección y poné el precio.', 'Si querés, agregá una descripción y una foto (se recorta sola y se achica).', 'Tocá «Crear producto»: en aproximadamente 1 minuto aparece en la web.', 'En la lista de abajo podés editarlo, ocultarlo o borrarlo.'],
    ojo: 'El nombre no se puede cambiar después: para renombrar, borrá y creá de nuevo. Máximo 20 productos nuevos.' },
  { modo: 'ingredientes', icono: 'i-box', titulo: 'Ingredientes', panel: 'panelIngredientes', breve: 'Que se apaguen solos los productos cuando se acaba un ingrediente.',
    sirve: 'En vez de marcar de a uno los productos, marcás que se acabó el pan (o la carne, el cheddar…) y todos los productos que lo usan quedan agotados en la web.',
    pasos: ['Creá el ingrediente (ej: «Pan de hamburguesa»).', 'Abrí «Productos que lo usan», tildá los que lo llevan y tocá «Guardar productos».', 'Cuando se acaba, tocá el botón del ingrediente para pasarlo a «Agotado». Cuando llega mercadería, volvé a tocarlo.', 'En «Stock» vas a ver esos productos como «Sin pan», por ejemplo.'],
    ojo: 'Un producto sigue agotado mientras falte cualquiera de sus ingredientes, o si está marcado a mano en «Stock». Los combos hay que tildarlos en cada ingrediente que llevan.' },
  { modo: 'respaldo', icono: 'i-download', titulo: 'Respaldo', panel: 'panelRespaldo', breve: 'Bajar una copia de la configuración y restaurarla.',
    sirve: 'Guarda en un archivo todo lo que se configura desde el panel (precios, productos nuevos con fotos, avisos, horarios…). Si algo se rompe o se borra por error, se puede volver a ese punto.',
    pasos: ['Tocá «Descargar respaldo»: se baja un archivo con la fecha. Guardalo en un lugar privado (el celular, el correo, la computadora).', 'Hacelo de vez en cuando y antes de cambios grandes.', 'Para volver atrás (solo el dueño): elegí el archivo en «Restaurar», mirá el resumen y tocá «Restaurar este respaldo».'],
    ojo: 'No incluye pedidos, códigos de puntos, cuentas de clientes ni el equipo. El archivo tiene la clave del mapa: no lo compartas. Al restaurar, lo actual se reemplaza (antes se baja una copia de lo que había).' },
  { modo: 'personal', icono: 'i-users', titulo: 'Personal', panel: 'panelPersonal', breve: 'Dar o sacar acceso al panel (solo el dueño).',
    sirve: 'Elegís quién del equipo puede entrar al panel, sin tocar Firebase. Esta pestaña la ve solo el dueño.',
    pasos: ['La persona entra a admin.html con su cuenta y toca «Pedir acceso» (escribe su nombre).', 'En «Pedidos de acceso» vas a verla: tocá «Aceptar» (o «Rechazar»).', 'Para sacar a alguien, tocá «Sacar» en «Equipo»: pierde el acceso enseguida.', 'Si no puede pedir acceso, agregala con su ID.'],
    ojo: 'Todos los del equipo ven los pedidos y pueden cambiar precios, stock y el resto. Solo vos (el dueño) manejás el equipo. No te podés sacar a vos.' },
  { modo: 'editar', icono: 'i-pencil', titulo: 'Editar', panel: 'panelEditar', breve: 'Cambiar el nombre visible, la descripción o la foto de un producto.',
    sirve: 'Los productos que ya estaban en la carta se pueden retocar sin esperar una actualización de la web: otra foto, otra descripción, otro nombre en la tarjeta.',
    pasos: ['Tocá «Editar» en el producto.', 'Cambiá el nombre, la descripción o elegí una foto nueva (se recorta y se achica sola). Lo que dejes vacío queda como siempre.', 'Tocá «Guardar cambios»: en aproximadamente 1 minuto lo ve la web.', '«Volver al original» borra todos los cambios de ese producto.'],
    ojo: 'El nombre que usan el carrito, el stock y los pedidos no cambia: solo se ve distinto en la tarjeta del menú. Los productos de «Nuevos» se editan allá.' },
  { modo: 'avisos', icono: 'i-bell', titulo: 'Avisos', panel: 'panelAvisos', breve: 'Avisos para los clientes y ofertas con fecha de fin.',
    sirve: 'Un aviso sale en una franja arriba de la web y en la campanita (por ejemplo «hoy el delivery demora más»). Una oferta baja el precio de un producto y muestra el anterior tachado.',
    pasos: ['Aviso: escribí el título y, si querés, el texto y hasta cuándo dura. Tocá «Publicar aviso».', 'Oferta: elegí el producto, el precio en oferta y cuándo termina. Tocá «Activar oferta».', 'Para sacar algo antes de tiempo, tocá «Apagar» en la lista.'],
    ojo: 'Lo vencido se apaga solo. La oferta tiene que ser menor al precio actual y un producto puede tener una sola oferta a la vez.' },
  { modo: 'resumen', icono: 'i-motorcycle', titulo: 'Resumen', panel: 'panelResumen', breve: 'Ver cuánto se vendió.',
    sirve: 'Te muestra ventas, cantidad de pedidos, pedido promedio, lo más pedido (por cantidad o por plata) y las ventas por hora o por día. Al final arma el cierre del día y deja bajar los datos para Excel.',
    pasos: ['Elegí el período: Hoy, Ayer, 7 días o 30 días.', 'Mirá los números de arriba y las listas de abajo.', 'Para cerrar el día: elegí «Hoy», mirá el texto de «Cierre y descargas» y tocá «Copiar» o «Enviar por WhatsApp».', 'Los botones CSV bajan un archivo que se abre en Excel.', 'Tocá «Actualizar» para traer los pedidos más nuevos.'],
    ojo: 'La plata por producto es aproximada (usa los precios de hoy). Cuenta los pedidos hechos desde la web, incluso los que todavía no se entregaron, y no cuenta los cancelados. No incluye lo vendido en el local sin pasar por la web.' },
  { modo: 'entrega', icono: 'i-location-dot', titulo: 'Entrega', panel: 'panelEntrega', breve: 'Tiempo estimado de entrega en la web.',
    sirve: 'Cuando el cliente escribe su dirección, la web calcula cuánto tarda el viaje y le suma la demora de la cocina para decirle un tiempo aproximado.',
    pasos: ['Elegí con qué se calcula (OpenRouteService es gratis) y pegá tu clave.', 'Poné la latitud y longitud del local y los minutos de cocina.', 'Tildá «Mostrar el tiempo estimado en la web» y tocá «Guardar».'],
    ojo: 'La demora de la cocina se publica mientras este panel esté abierto. Si algo falla, el cliente puede pedir igual: nunca se bloquea el pedido.' }
];
const irAAyuda = modo => {
  verModo('ayuda');
  const d = document.getElementById('ayuda-' + modo);
  if (d) { d.open = true; d.scrollIntoView({ block: 'start' }); }
  try { localStorage.setItem('z18_ayuda_vista', '1'); } catch (e) {}
  $('modos').querySelector('[data-modo="ayuda"]').classList.remove('sin-ver');
};
const armarAyuda = () => {
  $('ayIntro').replaceChildren(
    el('p', null, 'Cada botón de arriba es una sección del panel. Acá abajo tenés, para cada una, para qué sirve y cómo se usa. En cada sección también hay un botón «¿Cómo se usa?» que te trae directo a su explicación.'),
    el('h4', { class: 'ay-sub' }, 'Antes de empezar'),
    el('ol', null,
      el('li', null, 'Dejá el panel abierto en la cocina: los pedidos llegan solos. Tocá «Activar sonido» al entrar para escuchar la alerta.'),
      el('li', null, 'Lo que cambies en Stock, Precios, Nuevos, Avisos o Local llega a la web en aproximadamente 1 minuto.'),
      el('li', null, 'Si ves «Firebase no lo permitió», falta publicar las reglas de esa sección en Firebase (te lo avisa el que armó el panel).')),
    el('h4', { class: 'ay-sub' }, 'Si algo no anda'),
    el('ol', null,
      el('li', null, 'No suena la alerta: tocá el botón del parlante y revisá que no esté silenciado.'),
      el('li', null, 'No aparecen pedidos: mirá arriba el cartel «En vivo». Si dice sin conexión, revisá el internet.'),
      el('li', null, 'Cambiaste algo y la web sigue igual: esperá un minuto y recargá la web. Si no, cerrá la pestaña y abrila de nuevo.')));
  $('ayLista').replaceChildren(...AYUDA.map(a => el('details', { class: 'ayuda-item', id: 'ayuda-' + a.modo },
    el('summary', null, el('span', { class: 'ay-ico' }, icono(a.icono)), el('span', { class: 'ay-tit' }, el('b', null, a.titulo), el('small', null, a.breve))),
    el('div', { class: 'ay-cuerpo' },
      el('h4', null, 'Para qué sirve'), el('p', null, a.sirve),
      el('h4', null, 'Cómo se usa'), el('ol', null, ...a.pasos.map(p => el('li', null, p))),
      el('p', { class: 'ay-ojo' }, el('b', null, 'Ojo: '), a.ojo)))));
  AYUDA.filter(a => a.panel).forEach(a => {                               // cabecera de cada sección
    const panel = $(a.panel); if (!panel) return;
    panel.prepend(el('div', { class: 'cab-seccion' },
      el('span', { class: 'cab-ico' }, icono(a.icono)),
      el('div', { class: 'cab-texto' }, el('h2', null, a.titulo), el('p', null, a.breve)),
      el('button', { type: 'button', class: 'btn chico', onclick: () => irAAyuda(a.modo) }, icono('i-circle-question'), el('span', null, '¿Cómo se usa?'))));
  });
  try { if (!localStorage.getItem('z18_ayuda_vista')) $('modos').querySelector('[data-modo="ayuda"]').classList.add('sin-ver'); } catch (e) {}
};
armarAyuda();
$('modos').addEventListener('click', e => { const b = e.target.closest('button[data-modo="ayuda"]'); if (b) { try { localStorage.setItem('z18_ayuda_vista', '1'); } catch (x) {} b.classList.remove('sin-ver'); } });

// ───────────────────────── Ingredientes (Actualización 13) ─────────────────────────
// config/ingredientes = { items: { id: { nombre, agotado, productos: [nombres], creado } } }. Un producto está agotado si falta cualquiera de sus ingredientes.
const MAX_ING = 30;
let ingr = {}, ingrBaja = null, ingrListo = false, igOcupado = false;
const igAbiertos = new Set(), igBorradores = new Map();
const refIng = () => fb.doc(fb.db, 'config', 'ingredientes');
const errorIng = e => (e && e.code === 'permission-denied'
  ? 'Firebase no lo permitió. Falta publicar las reglas de «Ingredientes» en Firebase → Firestore → Reglas.'
  : 'No se pudo conectar. Revisá internet e intentá de nuevo.');
const ingredientesQueFaltan = nombre => Object.values(ingr).filter(x => x && x.agotado === true && Array.isArray(x.productos) && x.productos.includes(nombre)).map(x => x.nombre);
const productosElegibles = () => [...CARTA_STOCK.map(([g, n]) => [g, n]), ['Productos nuevos', Object.values(nuevos || {}).map(x => x && x.nombre).filter(Boolean).sort()]].filter(([, n]) => n.length);
async function operarIng(tarea) {
  if (!usuario || !ingrListo || igOcupado) return false;
  igOcupado = true; $('igError').textContent = ''; pintarIng();
  try { await conTiempo(tarea()); return true; }
  catch (e) { console.error('[Z18 ingredientes]', e); $('igError').textContent = e && e.code === 'timeout' ? 'Firebase no respondió. Revisá el panel antes de repetirlo.' : errorIng(e); return false; }
  finally { igOcupado = false; pintarIng(); }
}
const guardarIng = (id, campos) => fb.setDoc(refIng(), { items: { [id]: campos }, ...firma() }, { merge: true });
function pintarIng() {
  $('igAgregar').disabled = !ingrListo || igOcupado;
  if (!$('igLista')) return;
  const ids = Object.keys(ingr).sort((a, b) => ((ingr[a].nombre || '') < (ingr[b].nombre || '') ? -1 : 1));
  $('igLista').replaceChildren(...(ids.length ? ids.map(id => {
    const x = ingr[id], propios = new Set(Array.isArray(x.productos) ? x.productos : []), borrador = igBorradores.get(id) || new Set(propios);
    const marcas = new Map(), cambiado = () => borrador.size !== propios.size || [...borrador].some(n => !propios.has(n));
    const guardar = el('button', { type: 'button', class: 'btn chico principal', disabled: igOcupado || !cambiado(), onclick: async () => {
      if (await operarIng(() => guardarIng(id, { productos: [...borrador].sort().slice(0, 80) }))) { igBorradores.delete(id); avisar('Productos guardados'); }
    } }, 'Guardar productos');
    const grupos = productosElegibles().map(([g, nombres]) => el('div', { class: 'ig-prod' }, el('strong', { class: 'suave chico' }, g), ...nombres.map(n => {
      const c = el('input', { type: 'checkbox', checked: borrador.has(n), onchange: () => { if (c.checked) borrador.add(n); else borrador.delete(n); igBorradores.set(id, borrador); guardar.disabled = igOcupado || !cambiado(); resumen.textContent = `Productos que lo usan (${borrador.size})`; } });
      marcas.set(n, c); return el('label', null, c, n);
    })));
    const resumen = el('span', null, `Productos que lo usan (${borrador.size})`);
    const det = el('details', { class: 'ig-det', open: igAbiertos.has(id), ontoggle: () => { if (det.open) igAbiertos.add(id); else igAbiertos.delete(id); } }, el('summary', null, resumen), ...grupos,
      el('div', { class: 'ig-acciones' }, guardar));
    return el('section', { class: 'caja', dataset: { ing: id } },
      el('div', { class: 'ig-cab' }, el('h3', null, x.nombre || 'Sin nombre'),
        el('button', { type: 'button', class: 'st-item', 'aria-pressed': String(x.agotado === true), disabled: igOcupado, onclick: () => operarIng(() => guardarIng(id, { agotado: x.agotado !== true })) },
          el('span', null, 'Ahora'), el('b', null, x.agotado === true ? 'Agotado' : 'Hay'))),
      det,
      el('div', { class: 'ig-acciones' }, el('button', { type: 'button', class: 'btn chico peligro', disabled: igOcupado, onclick: async () => {
        if (!window.confirm(`¿Borrar el ingrediente «${x.nombre}»? Los productos que lo usaban dejan de depender de él.`)) return;
        if (await operarIng(() => fb.setDoc(refIng(), { items: { [id]: fb.deleteField() }, ...firma() }, { merge: true }))) { igBorradores.delete(id); igAbiertos.delete(id); avisar('Ingrediente borrado'); }
      } }, 'Borrar ingrediente')));
  }) : [el('p', { class: 'suave chico' }, ingrListo ? 'Todavía no creaste ingredientes.' : 'Cargando…')]));
  pintarStock();
}
$('formIng').addEventListener('submit', async e => {
  e.preventDefault();
  const nombre = $('igNombre').value.replace(/\s+/g, ' ').trim();
  const error = !NOMBRE_OK.test(nombre) || nombre.length > 30 ? 'Usá entre 2 y 30 letras, números o signos comunes.'
    : Object.values(ingr).some(x => (x.nombre || '').toLowerCase() === nombre.toLowerCase()) ? 'Ya existe un ingrediente con ese nombre.'
    : Object.keys(ingr).length >= MAX_ING ? `Llegaste al máximo de ${MAX_ING} ingredientes.` : '';
  $('igError').textContent = error;
  if (error) return;
  if (await operarIng(() => guardarIng(idDe('i'), { nombre, agotado: false, productos: [], creado: Date.now() }))) { $('igNombre').value = ''; avisar('Ingrediente agregado'); }
});
function escucharIngredientes() {
  pararIngredientes();
  $('igEstado').textContent = 'Cargando…';
  ingrBaja = fb.onSnapshot(refIng(), { includeMetadataChanges: true }, snap => {
    ingr = (snap.exists() && snap.data().items) || {}; ingrListo = true;
    $('igEstado').textContent = snap.metadata.hasPendingWrites ? 'Guardando… (todavía no llegó a la web)' : snap.metadata.fromCache ? 'Sin conexión: puede no estar al día.' : '';
    pintarIng();
  }, e => { console.error('[Z18 ingredientes]', e); $('igEstado').textContent = errorIng(e); });
}
function pararIngredientes() {
  if (ingrBaja) { ingrBaja(); ingrBaja = null; }
  ingr = {}; ingrListo = false; igOcupado = false; igBorradores.clear(); igAbiertos.clear();
  $('igNombre').value = ''; $('igError').textContent = ''; $('igEstado').textContent = ''; pintarIng();
}

// ───────────────────────── Respaldo (Actualización 12) ─────────────────────────
// Un archivo .json con los documentos de config/ que se manejan desde el panel + las fotos de productos. Los pedidos, códigos, clientes y el equipo NO se incluyen.
const RP_DOCS = {
  stock: ['agotados'], ingredientes: ['items'], carta: ['precios', 'ocultos'], nuevos: ['productos'], avisos: ['avisos'], ofertas: ['ofertas'], ediciones: ['items'],
  entrega: ['activo', 'proveedor', 'clave', 'lat', 'lng', 'baseMin', 'porPedidoMin', 'margenMin', 'maxKm'],
  horario: ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom', 'excepciones']
};
const RP_FOTO = /^data:image\/(webp|jpeg);base64,[A-Za-z0-9+/=]+$/, RP_ID = /^p[a-z0-9]{10}$/, RP_MAX = 15 * 1024 * 1024, RP_CLAVE = 'z18_respaldo_ultimo';
let rpPendiente = null, rpOcupado = false, rpSeq = 0;
const descargarArchivo = (nombre, texto, tipo) => {
  const url = URL.createObjectURL(new Blob([texto], { type: tipo }));
  const a = el('a', { href: url, download: nombre }); document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
};
const sello = ms => { const d = new Date(ms - UY_MS), p = n => String(n).padStart(2, '0'); return `${p(d.getUTCDate())}-${p(d.getUTCMonth() + 1)}-${d.getUTCFullYear()}-${p(d.getUTCHours())}${p(d.getUTCMinutes())}`; };
async function leerRespaldo() {
  const docs = {}, fotos = {};
  for (const n of Object.keys(RP_DOCS)) {
    const s = await conTiempo(fb.getDoc(fb.doc(fb.db, 'config', n)));
    if (!s.exists()) continue;
    const x = s.data() || {}, d = {};
    RP_DOCS[n].forEach(k => { if (x[k] !== undefined) d[k] = x[k]; });
    docs[n] = d;
  }
  const ids = new Set([...Object.keys((docs.nuevos || {}).productos || {}), ...Object.values((docs.ediciones || {}).items || {}).map(x => x && x.foto)].filter(id => RP_ID.test(id || '')));
  for (const id of ids) {
    const s = await conTiempo(fb.getDoc(fb.doc(fb.db, 'fotos_productos', id)));
    const f = s.exists() && (s.data() || {}).foto;
    if (typeof f === 'string' && RP_FOTO.test(f)) fotos[id] = f;
  }
  return { app: 'z18-respaldo', version: 1, creado: Date.now(), docs, fotos };
}
const bajarRespaldo = async prefijo => {
  const r = await leerRespaldo();
  descargarArchivo(`z18-${prefijo}-${sello(r.creado)}.json`, JSON.stringify(r, null, 1), 'application/json');
  return r;
};
const pintarUltimoRespaldo = () => {
  let t = 0; try { t = Number(localStorage.getItem(RP_CLAVE)) || 0; } catch (e) {}
  $('rpUltimo').textContent = t ? `Último respaldo bajado desde este dispositivo: ${fechaUY(t)} ${horaUY(t)}.` : 'Todavía no bajaste ninguno desde este dispositivo.';
};
$('rpBajar').addEventListener('click', async () => {
  if (!usuario || rpOcupado) return;
  rpOcupado = true; $('rpBajar').disabled = true; $('rpEstado').textContent = 'Preparando el respaldo…';
  try {
    const r = await bajarRespaldo('respaldo');
    try { localStorage.setItem(RP_CLAVE, String(r.creado)); } catch (e) {}
    pintarUltimoRespaldo();
    $('rpEstado').textContent = `Listo: ${Object.keys(r.docs).length} secciones y ${Object.keys(r.fotos).length} fotos. Revisá la carpeta de descargas.`;
  } catch (e) {
    console.error('[Z18 respaldo]', e);
    $('rpEstado').textContent = e && e.code === 'permission-denied' ? 'Firebase no dejó leer los datos.' : 'No se pudo armar el respaldo. Revisá internet e intentá de nuevo.';
  } finally { rpOcupado = false; $('rpBajar').disabled = !usuario; }
});
const contar = o => (o && typeof o === 'object' ? Object.keys(o).length : 0);
const limpiarArchivoRp = () => { rpPendiente = null; rpSeq++; $('rpResumen').replaceChildren(); $('rpRestaurarBtn').disabled = true; $('rpArchivo').value = ''; };
// Del archivo solo se aceptan las secciones y campos conocidos; lo demás se descarta. Firebase vuelve a validar cada dato con las reglas.
const revisarRespaldo = txt => {
  let r; try { r = JSON.parse(txt); } catch (e) { return { error: 'Ese archivo no parece un respaldo (no se pudo leer).' }; }
  if (!r || r.app !== 'z18-respaldo' || r.version !== 1 || !r.docs || typeof r.docs !== 'object' || Array.isArray(r.docs)) return { error: 'Ese archivo no es un respaldo de Z18.' };
  const docs = {};
  Object.keys(RP_DOCS).forEach(n => {
    const x = r.docs[n]; if (!x || typeof x !== 'object' || Array.isArray(x)) return;
    const d = {}; RP_DOCS[n].forEach(k => { if (Object.prototype.hasOwnProperty.call(x, k) && x[k] !== undefined && x[k] !== null) d[k] = x[k]; });
    docs[n] = d;
  });
  const fotos = {}; let descartadas = 0;
  Object.entries(r.fotos && typeof r.fotos === 'object' ? r.fotos : {}).forEach(([id, f]) => { if (RP_ID.test(id) && typeof f === 'string' && f.length <= 200000 && RP_FOTO.test(f)) fotos[id] = f; else descartadas++; });
  if (!Object.keys(docs).length) return { error: 'El respaldo está vacío.' };
  return { docs, fotos, descartadas, creado: Number(r.creado) || 0 };
};
$('rpArchivo').addEventListener('change', async () => {
  const f = $('rpArchivo').files[0]; rpPendiente = null; rpSeq++; const mia = rpSeq;
  $('rpError').textContent = ''; $('rpResumen').replaceChildren(); $('rpRestaurarBtn').disabled = true;
  if (!f) return;
  if (f.size > RP_MAX) { $('rpError').textContent = 'El archivo es demasiado grande para ser un respaldo.'; return; }
  let txt = ''; try { txt = await f.text(); } catch (e) { $('rpError').textContent = 'No se pudo leer el archivo.'; return; }
  if (mia !== rpSeq) return;
  const r = revisarRespaldo(txt);
  if (r.error) { $('rpError').textContent = r.error; return; }
  rpPendiente = r;
  const d = r.docs, filas = [
    ['Creado', r.creado ? `${fechaUY(r.creado)} ${horaUY(r.creado)}` : 'fecha desconocida'],
    ['Productos nuevos', contar((d.nuevos || {}).productos)], ['Productos editados', contar((d.ediciones || {}).items)],
    ['Precios cambiados', contar((d.carta || {}).precios)], ['Agotados', ((d.stock || {}).agotados || []).length || 0], ['Ocultos', ((d.carta || {}).ocultos || []).length || 0],
    ['Avisos', contar((d.avisos || {}).avisos)], ['Ofertas', contar((d.ofertas || {}).ofertas)], ['Fotos', contar(r.fotos)],
    ['Entrega', d.entrega ? 'sí' : 'no viene'], ['Horarios', d.horario ? 'sí' : 'no viene']];
  $('rpResumen').replaceChildren(...filas.map(([t, v]) => el('div', { class: 'rs-fila' }, el('div', null, el('span', null, t), el('small', null, String(v))))), ...(r.descartadas ? [el('p', { class: 'suave chico' }, `Se ignoraron ${r.descartadas} fotos con formato no válido.`)] : []));
  $('rpRestaurarBtn').disabled = !usuario || !esDueno || rpOcupado;
});
$('rpRestaurarBtn').addEventListener('click', async () => {
  if (!usuario || !esDueno || !rpPendiente || rpOcupado) return;
  if (!window.confirm('¿Restaurar este respaldo? Lo que hay ahora en esas secciones se reemplaza. Antes se baja una copia de lo actual.')) return;
  const r = rpPendiente; rpOcupado = true; $('rpRestaurarBtn').disabled = true; $('rpError').textContent = ''; $('rpEstado').textContent = 'Bajando una copia de lo actual…';
  try {
    await bajarRespaldo('antes-de-restaurar');
    $('rpEstado').textContent = 'Restaurando…';
    for (const [id, foto] of Object.entries(r.fotos)) await conTiempo(fb.setDoc(fb.doc(fb.db, 'fotos_productos', id), { foto, ...firma() }));     // primero las fotos, para que la web no busque una que todavía no está
    const lote = fb.writeBatch(fb.db);
    Object.entries(r.docs).forEach(([n, d]) => lote.set(fb.doc(fb.db, 'config', n), { ...d, ...firma() }));
    await conTiempo(lote.commit());
    $('rpEstado').textContent = 'Respaldo restaurado. La web lo toma en alrededor de 1 minuto.'; avisar('Respaldo restaurado'); limpiarArchivoRp();
  } catch (e) {
    console.error('[Z18 respaldo]', e);
    $('rpError').textContent = e && e.code === 'permission-denied' ? 'Firebase rechazó algún dato del archivo (o faltan reglas). Puede que se hayan restaurado solo las fotos: revisá el panel.' : e && e.code === 'timeout' ? 'Firebase no respondió. Revisá el panel antes de repetirlo.' : 'No se pudo restaurar. Revisá internet e intentá de nuevo.';
    $('rpEstado').textContent = '';
  } finally { rpOcupado = false; $('rpRestaurarBtn').disabled = !rpPendiente || !esDueno; }
});
function escucharRespaldo() { pararRespaldo(); $('rpBajar').disabled = false; $('rpRestaurar').hidden = !esDueno; pintarUltimoRespaldo(); }
function pararRespaldo() { limpiarArchivoRp(); rpOcupado = false; $('rpBajar').disabled = true; $('rpRestaurar').hidden = true; $('rpEstado').textContent = ''; $('rpError').textContent = ''; }

// ───────────────────────── Personal (Actualización 11) ─────────────────────────
// staff/{uid} = { rol: 'dueno' | 'personal', nombre, email, creadoEn, creadoPor } · solicitudes_staff/{uid} = { email, nombre, creadoEn }.
// El «dueño» (rol 'dueno') se marca a mano en la consola de Firebase; desde acá solo se crea gente con rol 'personal'.
let equipo = [], solicitudes = [], personalBajas = [], personalListo = false, ocupadoPersonal = false;
const errorPersonal = e => (e && e.code === 'permission-denied'
  ? 'Firebase no lo permitió. Falta publicar las reglas de «Personal» o tu cuenta no tiene rol «dueno».'
  : 'No se pudo conectar. Revisá internet e intentá de nuevo.');
const textoPe = (v, max) => String(v || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
const pintarPersonal = () => {
  $('peAgregar').disabled = !personalListo || ocupadoPersonal;
  $('peSolicitudes').replaceChildren(...(solicitudes.length ? solicitudes.map(s => el('div', { class: 'pr-item', dataset: { uid: s.id } },
    el('span', null, s.nombre || 'Sin nombre', el('small', { class: 'suave' }, s.email || s.id)),
    el('div', { class: 'pr-acciones' },
      el('button', { type: 'button', class: 'btn chico', disabled: ocupadoPersonal, onclick: () => aceptarSolicitud(s) }, 'Aceptar'),
      el('button', { type: 'button', class: 'btn chico peligro', disabled: ocupadoPersonal, onclick: () => rechazarSolicitud(s) }, 'Rechazar')))) : [el('p', { class: 'suave chico' }, personalListo ? 'No hay pedidos pendientes.' : 'Cargando…')]));
  $('peEquipo').replaceChildren(...equipo.map(m => {
    const yo = usuario && m.id === usuario.uid, protegido = yo || m.rol === 'dueno';
    return el('div', { class: 'pr-item', dataset: { uid: m.id } },
      el('span', null, m.nombre || 'Sin nombre', m.rol === 'dueno' ? el('span', { class: 'etiqueta-ed' }, 'Dueño') : null, yo ? el('span', { class: 'etiqueta-ed' }, 'Vos') : null, el('small', { class: 'suave' }, m.email || m.id)),
      el('div', { class: 'pr-acciones' }, protegido ? null : el('button', { type: 'button', class: 'btn chico peligro', disabled: ocupadoPersonal, onclick: () => sacarDelEquipo(m) }, 'Sacar')));
  }));
};
const nuevoMiembro = (uid, nombre, email) => ({ rol: 'personal', nombre, email, creadoEn: fb.serverTimestamp(), creadoPor: usuario.uid });
async function operarPersonal(tarea, error) {
  if (!usuario || !esDueno || !personalListo || ocupadoPersonal) return;
  ocupadoPersonal = true; $('peError').textContent = ''; pintarPersonal();
  try { await conTiempo(tarea()); return true; }
  catch (e) { console.error('[Z18 personal]', e); $('peError').textContent = e && e.code === 'timeout' ? 'Firebase no respondió. Revisá si se hizo antes de repetirlo.' : errorPersonal(e); avisar(error, true); }
  finally { ocupadoPersonal = false; pintarPersonal(); }
}
const aceptarSolicitud = async s => {
  if (!window.confirm(`¿Dar acceso a ${s.nombre || 'esta persona'} (${s.email || s.id})? Va a poder ver los pedidos y cambiar precios, stock y el resto del panel.`)) return;
  const lote = fb.writeBatch(fb.db);
  lote.set(fb.doc(fb.db, 'staff', s.id), nuevoMiembro(s.id, s.nombre || 'Sin nombre', s.email));
  lote.delete(fb.doc(fb.db, 'solicitudes_staff', s.id));
  if (await operarPersonal(() => lote.commit(), 'No se pudo dar el acceso')) avisar('Acceso dado');
};
const rechazarSolicitud = async s => {
  if (!window.confirm(`¿Rechazar el pedido de ${s.nombre || s.email || 'esta persona'}?`)) return;
  if (await operarPersonal(() => fb.deleteDoc(fb.doc(fb.db, 'solicitudes_staff', s.id)), 'No se pudo rechazar')) avisar('Pedido rechazado');
};
const sacarDelEquipo = async m => {
  if (!window.confirm(`¿Sacar a ${m.nombre || 'esta persona'} del equipo? Pierde el acceso al panel enseguida.`)) return;
  if (await operarPersonal(() => fb.deleteDoc(fb.doc(fb.db, 'staff', m.id)), 'No se pudo sacar')) avisar('Sacado del equipo');
};
$('formPersonal').addEventListener('submit', async e => {
  e.preventDefault();
  const uid = $('peUid').value.trim(), nombre = textoPe($('peNombre').value, 40);
  const error = !/^[A-Za-z0-9]{20,40}$/.test(uid) ? 'El ID no es válido: copialo completo de la pantalla «Sin permiso».' : !nombre ? 'Escribí el nombre.' : equipo.some(m => m.id === uid) ? 'Esa cuenta ya está en el equipo.' : usuario && uid === usuario.uid ? 'Ese ID es el tuyo.' : '';
  $('peError').textContent = error;
  if (error) return;
  const lote = fb.writeBatch(fb.db);
  lote.set(fb.doc(fb.db, 'staff', uid), nuevoMiembro(uid, nombre, ''));
  lote.delete(fb.doc(fb.db, 'solicitudes_staff', uid));       // si había pedido de esa cuenta, ya no hace falta
  if (await operarPersonal(() => lote.commit(), 'No se pudo agregar')) { $('formPersonal').reset(); avisar('Agregado al equipo'); }
});
function escucharPersonal() {
  pararPersonal();
  const fallo = e => { console.error('[Z18 personal]', e); $('peError').textContent = errorPersonal(e); };
  personalBajas.push(fb.onSnapshot(fb.collection(fb.db, 'staff'), snap => {
    equipo = snap.docs.map(d => { const x = d.data() || {}; return { id: d.id, rol: x.rol === 'dueno' ? 'dueno' : 'personal', nombre: textoPe(x.nombre, 40), email: textoPe(x.email, 100) }; })
      .sort((a, b) => (a.rol === 'dueno' ? 0 : 1) - (b.rol === 'dueno' ? 0 : 1) || (a.nombre < b.nombre ? -1 : 1));
    personalListo = true; pintarPersonal();
  }, fallo));
  personalBajas.push(fb.onSnapshot(fb.collection(fb.db, 'solicitudes_staff'), snap => {
    solicitudes = snap.docs.map(d => { const x = d.data() || {}; return { id: d.id, nombre: textoPe(x.nombre, 40), email: textoPe(x.email, 100) }; });
    pintarPersonal();
  }, fallo));
}
function pararPersonal() {
  personalBajas.forEach(f => f()); personalBajas = [];
  equipo = []; solicitudes = []; personalListo = false; ocupadoPersonal = false;
  $('btnPersonal').hidden = true; if ($('vTablero').dataset.modo === 'personal') verModo('pedidos');
  $('formPersonal').reset(); $('peError').textContent = ''; pintarPersonal();
}
// Desde la pantalla «Sin permiso»: la persona pide acceso y el dueño lo ve en su panel
$('spPedir').addEventListener('click', async () => {
  const u = cuentaSinPermiso, nombre = textoPe($('spNombre').value, 40), est = $('spPedidoEstado');
  if (!u) return;
  if (!nombre) { est.textContent = 'Escribí tu nombre.'; return; }
  $('spPedir').disabled = true; est.textContent = 'Enviando…';
  try {
    await conTiempo(fb.setDoc(fb.doc(fb.db, 'solicitudes_staff', u.uid), { email: String(u.email || '').slice(0, 100), nombre, creadoEn: fb.serverTimestamp() }));
    est.textContent = 'Listo: le avisamos al dueño. Cuando te acepte, tocá «Ya lo creé: reintentar».';
  } catch (e) {
    console.error('[Z18 personal]', e);
    est.textContent = e && e.code === 'permission-denied' ? 'No se pudo enviar (puede que ya hayas pedido antes). Avisale al dueño.' : 'No se pudo conectar. Intentá de nuevo.';
  } finally { $('spPedir').disabled = false; }
});

// ───────────────────────── Editar productos que ya existen (Actualización 9) ─────────────────────────
// config/ediciones = { items: { 'Nombre original': { nombre, descripcion, foto: 'pXXXXXXXXXX', fotoV } } }; la foto va en fotos_productos/{foto}.
const MAX_EDIC = 60;
let edicion = {}, edicionBaja = null, edicionLista = false, edNombreSel = null, edFotoElegida = '', edFotoSeq = 0, guardandoEd = false;
const refEdic = () => fb.doc(fb.db, 'config', 'ediciones');
const errorEdic = e => (e && e.code === 'permission-denied'
  ? 'Firebase no lo permitió. Falta publicar las reglas de «Editar» en Firebase → Firestore → Reglas.'
  : 'No se pudo conectar. Revisá internet e intentá de nuevo.');
const edTexto = (v, max) => String(v || '').replace(/[<>&"`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
const edVerFoto = d => { $('edVista').hidden = !d; if (d) $('edVista').src = d; else $('edVista').removeAttribute('src'); };
const edPuedeGuardar = () => { $('edGuardar').disabled = !edicionLista || guardandoEd; };
const edCerrar = () => { edNombreSel = null; edFotoElegida = ''; edFotoSeq++; guardandoEd = false; $('formEditar').reset(); edVerFoto(''); $('formEditar').hidden = true; $('edError').textContent = ''; };
const pintarEdLista = () => {
  $('edLista').replaceChildren(...CARTA_STOCK.filter(([g]) => g !== 'Extras').map(([grupo, nombres]) =>
    el('section', { class: 'caja' }, el('h3', null, grupo), ...nombres.map(n => {
      const x = edicion[n];
      return el('div', { class: 'pr-item', dataset: { edit: n } },
        el('span', null, n, x ? el('span', { class: 'etiqueta-ed' }, 'Editado') : null, x && x.nombre ? el('small', { class: 'suave' }, `Se ve como: ${x.nombre}`) : null),
        el('div', { class: 'pr-acciones' }, el('button', { type: 'button', class: 'btn chico', disabled: !edicionLista, onclick: () => edAbrir(n) }, 'Editar')));
    }))));
};
function edAbrir(n) {
  const x = edicion[n] || {};
  edNombreSel = n; edFotoElegida = ''; edFotoSeq++; guardandoEd = false;
  $('edProducto').textContent = n; $('edNombre').value = x.nombre || ''; $('edDescripcion').value = x.descripcion || ''; $('edFoto').value = '';
  edVerFoto(''); $('edQuitar').checked = false; $('edQuitarEt').hidden = !x.foto; $('edError').textContent = '';
  $('formEditar').hidden = false; edPuedeGuardar(); $('formEditar').scrollIntoView({ block: 'start' });
}
$('edCancelar').addEventListener('click', edCerrar);
$('edFoto').addEventListener('change', async () => {
  const mia = ++edFotoSeq, archivo = $('edFoto').files[0];
  edFotoElegida = ''; edVerFoto(''); $('edError').textContent = '';
  if (!archivo) return;
  guardandoEd = true; edPuedeGuardar();
  try {
    const datos = await prepararFoto(archivo);
    if (mia === edFotoSeq) { edFotoElegida = datos; edVerFoto(datos); $('edQuitar').checked = false; }
  } catch (e) {
    console.error('[Z18 editar] Foto:', e);
    if (mia === edFotoSeq) { $('edFoto').value = ''; $('edError').textContent = 'No se pudo usar esa foto. Probá con otra (JPG o PNG).'; }
  } finally { if (mia === edFotoSeq) { guardandoEd = false; edPuedeGuardar(); } }
});
const edBorrarFoto = id => { if (id) Promise.resolve().then(() => fb.deleteDoc(refFoto(id))).catch(() => {}); };   // si no se puede borrar, queda sin usar y no molesta
$('formEditar').addEventListener('submit', async e => {
  e.preventDefault();
  if (!usuario || !edicionLista || guardandoEd || !edNombreSel) return;
  const n = edNombreSel, antes = edicion[n] || {}, nombre = edTexto($('edNombre').value, 60), descripcion = edTexto($('edDescripcion').value, 200), quitar = $('edQuitar').checked && !edFotoElegida;
  if (nombre && !NOMBRE_OK.test(nombre)) { $('edError').textContent = 'El nombre tiene símbolos que no se pueden usar. Usá letras, números y signos comunes (2 a 60 caracteres).'; return; }
  const tieneFoto = (edFotoElegida || antes.foto) && !quitar;
  if (!nombre && !descripcion && !tieneFoto) { $('edError').textContent = 'No cambiaste nada. Para dejarlo como siempre usá «Volver al original».'; return; }
  if (!antes.nombre && !antes.descripcion && !antes.foto && Object.keys(edicion).length >= MAX_EDIC) { $('edError').textContent = `Llegaste al máximo de ${MAX_EDIC} productos editados.`; return; }
  guardandoEd = true; edPuedeGuardar(); $('edGuardar').textContent = 'Guardando…'; $('edError').textContent = '';
  try {
    const campos = { nombre: nombre || fb.deleteField(), descripcion: descripcion || fb.deleteField() };
    let fotoId = quitar ? '' : (antes.foto || '');
    if (edFotoElegida) {
      fotoId = antes.foto || idDe('p');
      await conTiempo(fb.setDoc(refFoto(fotoId), { foto: edFotoElegida, ...firma() }));
      campos.foto = fotoId; campos.fotoV = Date.now();
    } else if (quitar) { campos.foto = fb.deleteField(); campos.fotoV = fb.deleteField(); }
    await conTiempo(fb.setDoc(refEdic(), { items: { [n]: campos }, ...firma() }, { merge: true }));
    if (quitar) edBorrarFoto(antes.foto);
    avisar('Cambios guardados'); edCerrar();
  } catch (err) {
    console.error('[Z18 editar]', err);
    $('edError').textContent = err && err.code === 'timeout' ? 'Firebase no respondió. Revisá si se guardó antes de repetirlo.' : errorEdic(err);
  } finally { guardandoEd = false; $('edGuardar').textContent = 'Guardar cambios'; edPuedeGuardar(); }
});
$('edOriginal').addEventListener('click', async () => {
  if (!usuario || !edicionLista || guardandoEd || !edNombreSel) return;
  const n = edNombreSel;
  if (!window.confirm(`¿Volver «${n}» a como estaba originalmente?`)) return;
  guardandoEd = true; edPuedeGuardar();
  try {
    await conTiempo(fb.setDoc(refEdic(), { items: { [n]: fb.deleteField() }, ...firma() }, { merge: true }));
    edBorrarFoto((edicion[n] || {}).foto); avisar('Volvió al original'); edCerrar();
  } catch (err) { console.error('[Z18 editar]', err); $('edError').textContent = errorEdic(err); }
  finally { guardandoEd = false; edPuedeGuardar(); }
});
function escucharEdiciones() {
  pararEdiciones();
  $('edEstado').textContent = 'Cargando…';
  edicionBaja = fb.onSnapshot(refEdic(), { includeMetadataChanges: true }, snap => {
    edicion = snap.exists() ? (snap.data().items || {}) : {};
    edicionLista = true; pintarEdLista(); edPuedeGuardar();
    $('edEstado').textContent = snap.metadata.hasPendingWrites ? 'Guardando… (todavía no llegó a la web)' : snap.metadata.fromCache ? 'Sin conexión: puede no estar al día.' : '';
  }, e => { console.error('[Z18 editar]', e); $('edEstado').textContent = errorEdic(e); });
}
function pararEdiciones() {
  if (edicionBaja) { edicionBaja(); edicionBaja = null; }
  edicion = {}; edicionLista = false; edCerrar(); $('edEstado').textContent = ''; pintarEdLista();
}

// ───────────────────────── Horarios del local (Actualización 8) ─────────────────────────
// config/horario = { lun…dom: '20:00-23:00' (hasta 2 turnos separados por coma; '' = cerrado), excepciones: { id: { fecha:'AAAA-MM-DD', turnos, nota, creado } } }
// Un cierre pasada la medianoche se guarda como hora ≥ 24 ('20:00-26:00' = hasta las 02:00). Los días se cuentan en hora de Montevideo.
const DIAS_HO = [['lun', 'Lunes'], ['mar', 'Martes'], ['mie', 'Miércoles'], ['jue', 'Jueves'], ['vie', 'Viernes'], ['sab', 'Sábado'], ['dom', 'Domingo']];
const HORARIO_ORIGINAL = { lun: '', mar: '', mie: '20:00-23:00', jue: '20:00-23:00', vie: '20:00-24:00', sab: '20:00-24:00', dom: '20:00-23:00' };    // el mismo de app.js
const MAX_EXCEPCIONES = 20;
let horarioCfg = null, horarioBaja = null, horarioOk = false, horarioTocado = false, guardandoHorario = false;
const refHorario = () => fb.doc(fb.db, 'config', 'horario');
const minDe = v => { const m = /^(\d{1,2}):([0-5]\d)$/.exec(v || ''); return m ? +m[1] * 60 + +m[2] : NaN; };
const horaDe2 = min => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
const hoy_uy = () => new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
const errorHorario = e => (e && e.code === 'permission-denied'
  ? 'Firebase no lo permitió. Falta publicar las reglas de Horarios en Firebase → Firestore → Reglas.'
  : 'No se pudo conectar. Revisá internet e intentá de nuevo.');
// '20:00' y '00:00' (o '02:00') → '20:00-24:00' / '20:00-26:00' ; devuelve { texto } o { error }
const turnoATexto = (desde, hasta) => {
  const a = minDe(desde), c0 = minDe(hasta);
  if (Number.isNaN(a) || Number.isNaN(c0)) return { error: 'Completá la hora de apertura y la de cierre.' };
  const c = c0 <= a ? c0 + 1440 : c0;
  if (c - a > 18 * 60) return { error: 'Un turno no puede durar más de 18 horas.' };
  return { a, c, texto: `${horaDe2(a)}-${horaDe2(c)}` };
};
const textoATurnos = s => (s ? s.split(',').map(t => t.split('-').map(minDe)) : []);
const refsHo = {};
DIAS_HO.forEach(([k, nombre]) => {
  const r = refsHo[k] = {
    abierto: el('input', { type: 'checkbox', id: `ho-${k}` }),
    d1: el('input', { type: 'time', 'aria-label': `${nombre}: abre` }), h1: el('input', { type: 'time', 'aria-label': `${nombre}: cierra` }),
    d2: el('input', { type: 'time', 'aria-label': `${nombre}: segundo turno, abre` }), h2: el('input', { type: 'time', 'aria-label': `${nombre}: segundo turno, cierra` })
  };
  r.turnos = el('div', { class: 'ho-turnos' },
    el('div', { class: 'ho-turno' }, el('div', null, el('small', null, 'Abre'), r.d1), el('div', null, el('small', null, 'Cierra'), r.h1)),
    el('div', { class: 'ho-turno' }, el('div', null, el('small', null, 'Segundo turno: abre (opcional)'), r.d2), el('div', null, el('small', null, 'Cierra'), r.h2)));
  const ver = () => { r.turnos.hidden = !r.abierto.checked; };
  r.abierto.addEventListener('change', ver);
  r.ver = ver;
  $('hoDias').append(el('div', { class: 'ho-dia' }, el('label', { for: `ho-${k}` }, r.abierto, nombre), r.turnos));
});
const llenarHorario = dias => {
  DIAS_HO.forEach(([k]) => {
    const r = refsHo[k], t = textoATurnos(dias[k] || '');
    r.abierto.checked = t.length > 0;
    [r.d1.value, r.h1.value, r.d2.value, r.h2.value] = ['', '', '', ''];
    if (t[0]) { r.d1.value = horaDe2(t[0][0]); r.h1.value = horaDe2(t[0][1] % 1440); }
    if (t[1]) { r.d2.value = horaDe2(t[1][0]); r.h2.value = horaDe2(t[1][1] % 1440); }
    r.ver();
  });
};
document.getElementById('formHorario').addEventListener('input', () => { horarioTocado = true; });
$('hoRestaurar').addEventListener('click', () => { llenarHorario(HORARIO_ORIGINAL); horarioTocado = true; $('hoError').textContent = 'Listo: tocá «Guardar horario» para aplicarlo.'; });
$('formHorario').addEventListener('submit', async e => {
  e.preventDefault();
  if (!usuario || !horarioOk || guardandoHorario) return;
  const datos = {}; let error = '';
  for (const [k, nombre] of DIAS_HO) {
    const r = refsHo[k];
    if (!r.abierto.checked) { datos[k] = ''; continue; }
    const t1 = turnoATexto(r.d1.value, r.h1.value);
    if (t1.error) { error = `${nombre}: ${t1.error}`; break; }
    const hay2 = r.d2.value || r.h2.value;
    if (!hay2) { datos[k] = t1.texto; continue; }
    const t2 = turnoATexto(r.d2.value, r.h2.value);
    if (t2.error) { error = `${nombre} (segundo turno): ${t2.error}`; break; }
    if (t2.a < t1.c) { error = `${nombre}: el segundo turno tiene que empezar después de que termina el primero.`; break; }
    if (t2.c > 2880) { error = `${nombre}: el segundo turno termina demasiado tarde.`; break; }
    datos[k] = `${t1.texto},${t2.texto}`;
  }
  $('hoError').textContent = error;
  if (error) return;
  guardandoHorario = true; $('hoGuardar').disabled = true; $('hoGuardar').textContent = 'Guardando…';
  try {
    await conTiempo(fb.setDoc(refHorario(), { ...datos, ...firma() }, { merge: true }));
    horarioTocado = false; avisar('Horario guardado');
  } catch (err) {
    console.error('[Z18 horario]', err);
    $('hoError').textContent = err && err.code === 'timeout' ? 'Firebase no respondió. Revisá si se guardó antes de repetirlo.' : errorHorario(err);
  } finally { guardandoHorario = false; $('hoGuardar').disabled = !horarioOk; $('exGuardar').disabled = !horarioOk; $('hoGuardar').textContent = 'Guardar horario'; }
});
$('exTipo').addEventListener('change', () => { $('exHoras').hidden = $('exTipo').value !== 'especial'; });
$('formExcepcion').addEventListener('submit', async e => {
  e.preventDefault();
  if (!usuario || !horarioOk || guardandoHorario) return;
  const fecha = $('exFecha').value, hoy = hoy_uy(), cfg = (horarioCfg && horarioCfg.excepciones) || {}, nota = $('exNota').value.replace(/\s+/g, ' ').trim();
  const venc = Object.entries(cfg).filter(([, v]) => v.fecha < hoy).map(([id]) => id), vigentes = Object.entries(cfg).filter(([id]) => !venc.includes(id));
  let turnos = '', error = '';
  if ($('exTipo').value === 'especial') { const t = turnoATexto($('exDesde').value, $('exHasta').value); if (t.error) error = t.error; else turnos = t.texto; }
  if (!error) error = !/^\d{4}-\d{2}-\d{2}$/.test(fecha) ? 'Elegí la fecha.'
    : fecha < hoy ? 'La fecha ya pasó.'
    : fecha > new Date(Date.now() - 3 * 3600e3 + 366 * 864e5).toISOString().slice(0, 10) ? 'Elegí una fecha dentro del próximo año.'
    : vigentes.some(([, v]) => v.fecha === fecha) ? 'Ya hay un día especial para esa fecha. Quitalo primero.'
    : vigentes.length >= MAX_EXCEPCIONES ? `Llegaste al máximo de ${MAX_EXCEPCIONES} días especiales. Quitá alguno.` : '';
  $('exError').textContent = error;
  if (error) return;
  guardandoHorario = true; $('exGuardar').disabled = true;
  const mapa = { [idDe('e')]: { fecha, turnos, nota, creado: Date.now() } };
  venc.forEach(v => { mapa[v] = fb.deleteField(); });
  try { await conTiempo(fb.setDoc(refHorario(), { excepciones: mapa, ...firma() }, { merge: true })); $('formExcepcion').reset(); $('exHoras').hidden = true; avisar('Día especial agregado'); }
  catch (err) { console.error('[Z18 horario]', err); $('exError').textContent = err && err.code === 'timeout' ? 'Firebase no respondió. Revisá si se guardó antes de repetirlo.' : errorHorario(err); }
  finally { guardandoHorario = false; $('exGuardar').disabled = !horarioOk; }
});
const pintarExcepciones = () => {
  const hoy = hoy_uy(), lista = Object.entries((horarioCfg && horarioCfg.excepciones) || {}).sort((a, b) => (a[1].fecha < b[1].fecha ? -1 : 1));
  $('exLista').replaceChildren(...lista.map(([id, v]) => {
    const [y, m, d] = v.fecha.split('-'), pasada = v.fecha < hoy;
    const detalle = `${v.turnos ? 'Abrimos ' + v.turnos.split(',').map(t => t.split('-').map(x => horaDe2(minDe(x) % 1440)).join(' a ')).join(' y ') : 'Cerrado'}${v.nota ? ' · ' + v.nota : ''}${pasada ? ' · ya pasó' : ''}`;
    return el('div', { class: 'pr-item' + (pasada ? ' oculto' : ''), dataset: { fecha: v.fecha } },
      el('span', null, `${d}/${m}/${y}`, el('small', { class: 'suave' }, detalle)),
      el('div', { class: 'pr-acciones' }, el('button', { type: 'button', class: 'btn chico peligro', onclick: async () => {
        if (!usuario || !window.confirm(`¿Quitar el día especial del ${d}/${m}/${y}?`)) return;
        try { await conTiempo(fb.setDoc(refHorario(), { excepciones: { [id]: fb.deleteField() }, ...firma() }, { merge: true })); }
        catch (err) { console.error('[Z18 horario]', err); avisar(errorHorario(err), true); }
      } }, pasada ? 'Quitar' : 'Quitar')));
  }));
};
function escucharHorario() {
  pararHorario();
  $('hoEstado').textContent = 'Cargando…';
  horarioBaja = fb.onSnapshot(refHorario(), { includeMetadataChanges: true }, snap => {
    const d = snap.exists() ? snap.data() : null;
    horarioCfg = d; horarioOk = true;
    if (!horarioTocado) llenarHorario(d ? Object.fromEntries(DIAS_HO.map(([k]) => [k, typeof d[k] === 'string' ? d[k] : HORARIO_ORIGINAL[k]])) : HORARIO_ORIGINAL);
    pintarExcepciones();
    $('hoGuardar').disabled = guardandoHorario; $('exGuardar').disabled = guardandoHorario;
    $('hoEstado').textContent = snap.metadata.hasPendingWrites ? 'Guardando… (todavía no llegó a la web)' : snap.metadata.fromCache ? 'Sin conexión: puede no estar al día.' : d ? 'Horario guardado: es el que usa la web.' : 'Todavía no guardaste un horario: la web usa el de siempre.';
  }, e => { console.error('[Z18 horario]', e); $('hoEstado').textContent = errorHorario(e); });
}
function pararHorario() {
  if (horarioBaja) { horarioBaja(); horarioBaja = null; }
  horarioCfg = null; horarioOk = false; horarioTocado = false; guardandoHorario = false;
  llenarHorario(HORARIO_ORIGINAL); $('formExcepcion').reset(); $('exHoras').hidden = true; $('hoError').textContent = $('exError').textContent = '';
  $('hoGuardar').disabled = true; $('exGuardar').disabled = true; pintarExcepciones();
}

// ───────────────────────── 8) Arranque ─────────────────────────
const arrancar = async () => {
  $('reintentarCarga').hidden = true; $('cargandoTexto').textContent = 'Cargando…'; mostrar('vCargando');
  try { await cargarFirebase(); }
  catch (e) {
    console.error('[Z18 cocina] No se pudo cargar Firebase:', e);
    $('cargandoTexto').textContent = 'No pudimos conectar con Firebase. Revisá internet.'; $('reintentarCarga').hidden = false; return;
  }
  fb.onAuthStateChanged(fb.auth, alCambiarSesion);   // avisa al abrir (sesión guardada o no) y cada vez que alguien entra o sale
};
$('reintentarCarga').addEventListener('click', arrancar);
arrancar();
