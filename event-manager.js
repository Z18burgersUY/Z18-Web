/* ═══════════════════════════════════════════════════════════════════════════════════════════════
   Z18 · GESTOR DE EVENTOS TEMÁTICOS  ("Mod Loader")
   ───────────────────────────────────────────────────────────────────────────────────────────────
   Viste la web de un evento de temporada (Navidad, Verano…) SIN tocar la lógica del sitio. Un evento tiene dos partes:
     · el TEMA, que es solo CSS y vive en styles.css, en una sección «EVENTO · …» colgada de html[data-evento="…"]:
       paleta (variables), emojis de los títulos, detalles de los paneles. Es lo que cambia el aspecto.
     · el DECORADO dinámico (opcional): un "mod" del registro EVENTS (más abajo), { nombre, css, js }, que agrega nodos sueltos (copos, sello…).

   ► INTERRUPTOR GENERAL — es la única línea que hay que cambiar:

         const activeEvent = 'calendario';  // AUTOMÁTICO (el de siempre): cada día rige el evento que diga CALENDARIO; los días que no están en el calendario, la web de siempre
         const activeEvent = null;          // APAGADO: no se toca nada, la web queda tal cual (y se ignora el calendario)
         const activeEvent = 'navidad';     // FIJO: tema + decorado de Navidad todos los días (salvo los días del calendario, que mandan)

   ► CALENDARIO (eventos por fecha): además del interruptor, la lista CALENDARIO (más abajo, dentro de Z18EventManager) prende un evento SOLO en un rango de días y lo apaga
     solo después, sin que nadie tenga que subir nada el día que empieza ni el que termina. Cada línea es así:
         { evento: 'estreno', desde: '2026-11-19', hasta: '2026-11-25' }      // del 19 al 25 de noviembre de 2026, los dos días incluidos
     · Cuentan los días de Montevideo (UTC−3; Uruguay no cambia la hora en verano): el evento rige desde las 00:00 del día «desde» hasta las 24:00 del día «hasta»,
       y al día siguiente rige la línea que toque ese día o, si no hay ninguna, el evento fijo del interruptor general (con 'calendario': ninguno, la web de siempre).
       Para cambiar los días se editan esas dos fechas (AAAA-MM-DD). Si tiene que arrancar a una hora, «desde» la lleva al lado: '2026-12-23 13:00'. Una línea puede repetir un evento (Verano en dos tramos) y, si dos líneas se pisan, gana la de más arriba.
     · Para sumar un evento nuevo (Pascua, Día de la Madre…): se arma su sección en styles.css (y, si lo necesita, su entrada en EVENTS) y se agrega UNA línea al calendario.
     · El interruptor general manda: con «null» (apagado) tampoco se prende el del calendario. Una línea mal escrita se ignora y la web sigue como si no existiera.
     · Se mira al cargar la página: quien la tenga abierta a medianoche ve el cambio al recargarla.
   ► VER UN TEMA ANTES DE SU FECHA: agregá «?evento=nombre» al final de la dirección de la web (por ejemplo z18-web.vercel.app/?evento=anionuevo) y esa pantalla muestra ese tema
     aunque no sea su fecha. Vale solo para esa visita (no se guarda y no cambia nada para nadie más). Los nombres son los del CALENDARIO (estreno, navidad, navidadnueva, nochebuena, anionuevo, reyes, verano,
     carnaval); uno que no esté ahí se ignora, y con el interruptor general apagado (null) tampoco funciona.
   ► ELECCIÓN DEL CLIENTE: con un evento en curso, «Mi cuenta» muestra un interruptor («Tema de Navidad») para que cada cliente lo prenda o apague.
     Su decisión queda en localStorage (clave z18_evento_off = nombre del evento apagado) y se respeta al recargar; solo vale para ESE evento
     (si mañana el evento es otro, se muestra igual; única excepción: la Navidad nueva del 25 y 26 respeta lo que el cliente haya decidido con la Navidad de siempre, porque para él es el mismo «Tema de Navidad»). El interruptor lo maneja app.js a través de window.Z18Events (ver más abajo).
   ► LOGO DEL EVENTO: cada evento puede traer su propio logo. En su entrada de EVENTS van dos propiedades:
        logo:   'assets/logo-navidad.webp'                      el archivo (cuadrado y con fondo transparente, como assets/logo.webp): subilo a esa ruta del repositorio (o, si el repo no usa carpetas, suelto en la raíz)
        logoEn: ['#logo', 'footer img[alt^="Emblema"]', '#auth .safe-auth-top img']
                                                                 qué <img> lo usan, como selectores CSS (Navidad: la cabecera, el pie y la barra de «Mi cuenta»). Sin `logoEn`: solo '#logo'.
     La señal es SIEMPRE html[data-evento] (el mismo atributo del que cuelga el tema; nada mira data-theme ni z18_theme, que solo valen light / dark):
     lo pone el gestor salvo que el cliente haya apagado el evento (z18_evento_off), y mientras esté puesto esos <img> usan el logo del evento.
     Los tres: #logo = el <img id="logo"> de la cabecera · 'footer img[alt^="Emblema"]' = el del pie · '#auth .safe-auth-top img' = el logo chico de arriba a la derecha
     de «Mi cuenta» (la barra del panel, junto a «Atrás»). En «Mi cuenta» NO sirve '#auth img': ese panel también muestra fotos de productos (la hamburguesa
     favorita, el catálogo de Puntos Z) y se las pisaría con el logo; por eso el selector baja solo hasta la barra de arriba (.safe-auth-top).
     El favicon queda como está (salvo en un repositorio plano: ver «Respaldo»).
        · Sin parpadeo: el <img> se cambia en el instante en que el navegador lo arma —antes de dibujarlo, y antes de que el pie (lazy) pida su
          archivo— y sin mover nada: ya trae width/height. Si el <img> ya existe (el interruptor de «Mi cuenta»), se cambia en el acto.
        · Sigue al interruptor de «Mi cuenta» sin recargar: Z18Events.elegir / apagar / encender cambian o devuelven todos los logos a la vez.
        · Respaldo: de cada <img> se guarda su src y su onerror tal como venían en el HTML; al apagar el evento se devuelven.
          Si el archivo no está en la ruta de `logo`, se prueba en la RAÍZ del sitio con el mismo nombre (como hace el logo de siempre cuando el
          repositorio guarda los archivos sueltos, sin carpetas): si está ahí se usa ese —y el ícono de la pestaña, si su carpeta tampoco existe,
          pasa a su archivo de la raíz— y la consola avisa. Si no está en ninguna, TODOS vuelven solos al logo de siempre, con su respaldo
          original, y en esa visita no se reintenta (al recargar, sí). Sin `logo`, el evento no toca ningún logo.
        · Diagnóstico: cuando el logo no se encuentra en la ruta configurada, la consola (DevTools → Console) lo cuenta con la URL que falló y la CAUSA
          exacta: HTTP 404 (el archivo no está en esa ruta), 200 pero con otra página en vez de una imagen (tipo MIME equivocado: típico de un rewrite
          de Vercel), archivo dañado o pedido bloqueado (extensión, CSP, CORS). Si un selector de `logoEn` no encuentra nada, o encuentra algo que no
          es un <img>, también lo avisa. Y a pedido: Z18Events.diagnostico() en la consola revisa todo junto (interruptor, elección de este navegador,
          selectores, rutas y respuesta del servidor) y lo escribe con ✔ / ✘.
   ► Este archivo se carga en el <head> a propósito: el atributo data-evento queda puesto ANTES del primer dibujo y no hay parpadeo
     (también la elección guardada del cliente se lee ahí, antes de pintar).
   ► REDEFINIR un evento (otro color, otro brillo): cambiá las variables --nav-* de la sección «EVENTO · NAVIDAD» de styles.css
     (hay un bloque para modo oscuro y otro para modo claro). Los emojis de cada título están en esa misma sección, en la parte «3 · Emojis».
   ► SUMAR OTRO EVENTO (Verano, Pascua, Día de la Madre…): SOLO DOS PASOS, sin tocar ninguna lógica (ni este archivo, salvo la línea del interruptor, ni app.js):
        1) styles.css → sumá la sección del evento. Al final del archivo está la «PLANTILLA · EVENTO NUEVO»: se copia lo que dice, se pega arriba de la plantilla,
           se cambia NOMBRE por el nombre del evento (minúsculas, sin espacios ni tildes: verano, pascua…) y se ponen sus colores. En esa misma sección van el
           nombre y el emoji que muestra el interruptor de «Mi cuenta» (--evento-nombre y --evento-emoji: «☀️ Tema de Verano»).
        2) acá abajo, en CALENDARIO → una línea con el nombre y los días:   { evento: 'verano', desde: '2027-01-07', hasta: '2027-01-21' },
           (o, para dejarlo fijo todos los días: const activeEvent = 'verano'; en la línea del interruptor general)
      Y listo: el tema se pinta solo (cuelga de html[data-evento="verano"]), el interruptor de «Mi cuenta» aparece con su nombre y su emoji, cada cliente puede apagarlo
      (su elección vale solo para ESE evento) y de Navidad no queda nada: su decorado, su logo y su CSS cuelgan de html[data-evento="navidad"] y con otro evento
      puesto no se aplican. Si activeEvent no coincide con ninguna sección de styles.css ni con una entrada de EVENTS (un error de tipeo, o falta subir styles.css), el
      gestor no enciende nada y la consola avisa «Evento desconocido»: nunca queda un interruptor sin tema.
   ► OPCIONAL — decorado propio y logo propio: solo si el evento los necesita se suma además una entrada a EVENTS (más abajo), con el mismo nombre. Las entradas son
     todas opcionales (con una entrada, sus nombre/emoji mandan sobre los de la sección de styles.css):
        nombre, emoji → lo que dice el interruptor (si falta: --evento-nombre / --evento-emoji de styles.css y, si tampoco están, el nombre con la primera en mayúscula)
        css      → texto CSS que se inyecta en <style id="z18-evento-…-css">      (o cssUrl: 'eventos/verano.css')
        js(ctx)  → función que arma el decorado (ctx.add(nodo, padre, alInicio) lo agrega y se limpia solo al apagar);
                   puede devolver una función de limpieza extra                      (o jsUrl: 'eventos/verano.js')
        logo, logoEn → el logo del evento y los <img> que lo usan (ver «LOGO DEL EVENTO» más arriba). Va en el registro y no en styles.css porque el cambio de logo
                       tiene que pasar ANTES del primer dibujo, cuando styles.css todavía no llegó.
   Reglas de oro: nada de position estático que mueva el diseño (usá absolute/fixed), pointer-events: none en el decorado, y respetar
   prefers-reduced-motion. Si el mod falla, el gestor lo apaga solo y la web sigue funcionando.
   Desde la consola del navegador: Z18Events.apagar() lo quita al instante (solo esta visita) y Z18Events.encender() lo vuelve a poner;
   Z18Events.elegir(true / false) hace lo mismo y además guarda la elección, igual que el interruptor de «Mi cuenta».
   ═══════════════════════════════════════════════════════════════════════════════════════════════ */
const activeEvent = 'calendario';

(function Z18EventManager(eventoBase) {
  'use strict';

  /* ───────────────────────────── CALENDARIO (eventos por fecha) ─────────────────────────────
     Cada línea prende un evento solo entre dos fechas de Montevideo (las dos incluidas) y después vuelve el del interruptor general (ver «CALENDARIO» arriba).
     El nombre tiene que ser el de un evento que exista (una sección de styles.css y/o una entrada de EVENTS más abajo). */
  const CALENDARIO = [
    { evento: 'estreno',   desde: '2026-11-19', hasta: '2026-11-25' },    // semana del estreno (Edición Neón): jueves 19 a miércoles 25 de noviembre de 2026
    { evento: 'nochebuena', desde: '2026-12-23 13:00', hasta: '2026-12-24' },  // Nochebuena: desde el miércoles 23 a las 13:00 hasta el final del jueves 24 (cuenta regresiva hasta las 00:00 del 25)
    { evento: 'navidad',   desde: '2026-11-26', hasta: '2026-12-23' },    // Navidad: del jueves 26 de noviembre al miércoles 23 de diciembre…
    { evento: 'navidadnueva', desde: '2026-12-25', hasta: '2026-12-26' },  // …y el viernes 25 y el sábado 26, la Navidad nueva (remodelada: moto de Papá Noel, paisaje nevado, focos que persiguen en el aro del logo)
    { evento: 'anionuevo', desde: '2026-12-27', hasta: '2027-01-02' },    // Año Nuevo: del domingo 27 de diciembre al sábado 2 de enero
    { evento: 'reyes',     desde: '2027-01-03', hasta: '2027-01-06' },    // Reyes: del domingo 3 al miércoles 6 de enero
    { evento: 'verano',    desde: '2027-01-07', hasta: '2027-01-21' },    // Verano: del jueves 7 al jueves 21 de enero…
    { evento: 'carnaval',  desde: '2027-01-22', hasta: '2027-02-09' },    // Carnaval: del viernes 22 de enero al martes 9 de febrero (feriados: lunes 8 y martes 9). FECHAS APROXIMADAS: confirmarlas cuando salga el calendario oficial
    { evento: 'verano',    desde: '2027-02-10', hasta: '2027-02-28' }     // …y otra vez Verano hasta fin de febrero. Después: la web de siempre, hasta que se sume otro evento a esta lista
  ];
  const ahoraEnMontevideo = () => new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 16).replace('T', ' ');   // 'AAAA-MM-DD HH:MM' en Montevideo (UTC−3, sin horario de verano), sea cual sea la zona del celular
  const FECHA = /^\d{4}-\d{2}-\d{2}$/;
  const DESDE = /^\d{4}-\d{2}-\d{2}( \d{2}:\d{2})?$/;   // «desde» puede llevar hora: '2026-12-23 13:00'
  const vistaPrevia = () => {                          // «?evento=anionuevo» al final de la dirección: ese tema en ESTA pantalla, antes de su fecha (no se guarda; solo vale un nombre que esté en el CALENDARIO)
    try {
      const v = new URLSearchParams(location.search).get('evento');
      return typeof v === 'string' && /^[a-z]{3,12}$/.test(v) && CALENDARIO.some(f => f && f.evento === v) ? v : null;
    } catch (e) { return null; }
  };
  const eventoDelDia = base => {                       // el evento que rige HOY: el del calendario si hay uno y, si no, el del interruptor general ('calendario' = ninguno)
    if (base === null || base === undefined || base === false || base === '') return base;   // interruptor general apagado: manda, no se prende nada
    const previa = vistaPrevia();
    if (previa) return previa;
    try {
      const ahora = ahoraEnMontevideo(), hoy = ahora.slice(0, 10);
      for (const f of CALENDARIO) {
        if (f && typeof f.evento === 'string' && DESDE.test(f.desde) && FECHA.test(f.hasta) && ahora >= f.desde && hoy <= f.hasta) return f.evento;
      }
    } catch (e) { /* un calendario roto nunca rompe la web: queda el interruptor general */ }
    return base === 'calendario' ? null : base;        // 'calendario': los días que no están en la lista no hay evento (la web de siempre)
  };
  const activeEvent = eventoDelDia(eventoBase);        // desde acá, «activeEvent» es el evento de HOY (el de afuera es solo el interruptor general)

  /* ───────────────────────────── PIEZAS COMUNES DE LOS EVENTOS DE LA TEMPORADA ─────────────────────────────
     Año Nuevo, Reyes, Verano y Carnaval comparten: la capa de la cabecera (absoluta, sin clics y detrás del contenido), una «zona» de arriba donde vive todo lo que se mueve
     (llega hasta el final del logo: nada pasa por detrás del título ni del subtítulo), el sello inclinado, la cuenta regresiva (Año Nuevo y Reyes), los efectos sobre el logo
     (flota, un brillo lo cruza y hay destellos en puntos del dibujo) y un chorro de chispas al tocar «Agregar al carrito». Cada evento suma su propio decorado.
     Todo es CSS y SVG propios: sin imágenes que subir (salvo el logo de cada evento). Los colores salen de las variables --tm-* de la sección del evento en styles.css
     (con un valor de respaldo por si faltaran). Con «reducir movimiento» activado en el aparato todo queda quieto o se esconde. */
  const CSS_CAPA = `
        /* Capa decorativa dentro de la cabecera: absoluta, sin clics y detrás del contenido → no mueve nada (cero CLS) */
        .z18-evt-capa { position: absolute; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; --logo: 11rem; }
        @media (min-width: 640px) { .z18-evt-capa { --logo: 13rem; } }                       /* el alto del logo de la cabecera: 11 rem y, desde 640 px, 13 rem */
        .z18-evt-zona { position: absolute; left: 0; right: 0; top: 0; height: calc(2.5rem + var(--logo) + .5rem); overflow: hidden; }
        /* «Suave»: lo que llega al borde de abajo de la zona se desvanece en vez de cortarse en línea recta */
        .z18-evt-suave { -webkit-mask-image: linear-gradient(#000 calc(100% - 1.7rem), transparent); mask-image: linear-gradient(#000 calc(100% - 1.7rem), transparent); }
        .z18-evt-cielo { position: absolute; left: 0; right: 0; top: 0; height: 16rem; }
        /* Sello (izquierda) y cuenta regresiva (derecha): etiquetas inclinadas a los costados del logo; en el celular van pegadas al borde y en pantallas anchas junto al logo */
        .z18-evt-sello, .z18-evt-cuenta { position: absolute; top: 1.9rem; padding: .1rem .55rem; border-radius: 9999px; white-space: nowrap;
                         font: 400 .82rem/1.25 'Bebas Neue', sans-serif; letter-spacing: .08em; color: rgb(var(--tm-on, 255 255 255));
                         background: linear-gradient(135deg, rgb(var(--tm-boton, 214 0 116)), rgb(var(--tm-boton-hondo, 150 0 130)));
                         box-shadow: 0 2px 12px rgb(var(--tm-a, 255 208 96) / .55), 0 0 0 1px rgb(var(--tm-c, 90 220 255) / .9); }
        .z18-evt-sello { left: max(.6rem, calc(50% - 17.5rem)); transform: rotate(-4deg); }
        .z18-evt-cuenta { right: max(.6rem, calc(50% - 17.5rem)); transform: rotate(4deg); min-width: 6.6rem; text-align: center; font-variant-numeric: tabular-nums; }
        .z18-evt-brindis .z18-evt-cuenta { animation: z18-evt-late 1.1s cubic-bezier(.42, 0, .58, 1) infinite alternate; }
        @keyframes z18-evt-late { from { transform: rotate(4deg) scale(1); } to { transform: rotate(4deg) scale(1.1); } }
        /* Sobre el logo: flota apenas y un brillo lo cruza de tanto en tanto (el brillo usa el propio logo como molde: solo se ve sobre el dibujo) */
        .z18-evt-marco { animation: z18-evt-flota 7s cubic-bezier(.45, 0, .55, 1) infinite alternate; }
        @keyframes z18-evt-flota { from { transform: translateY(.18rem); } to { transform: translateY(-.28rem); } }
        .z18-evt-sobre { position: absolute; inset: 0; pointer-events: none; }
        .z18-evt-brillo { position: absolute; inset: 0; overflow: hidden; -webkit-mask-size: contain; mask-size: contain; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;
                          -webkit-mask-position: center; mask-position: center; }
        .z18-evt-brillo::before { content: ""; position: absolute; top: -12%; bottom: -12%; left: 0; width: 28%;
                                  background: linear-gradient(100deg, transparent, rgb(255 255 255 / .78) 50%, transparent); transform: translateX(-150%) skewX(-16deg);
                                  animation: z18-evt-barrido 7s cubic-bezier(.4, 0, .2, 1) infinite; animation-delay: 1.4s; }
        @keyframes z18-evt-barrido { 0%, 58% { transform: translateX(-150%) skewX(-16deg); } 100% { transform: translateX(420%) skewX(-16deg); } }
        /* Destello: cruz de luz con un halo, aparece un instante y gira (queda quieto y chico con «reducir movimiento») */
        .z18-evt-destello { position: absolute; left: var(--x); top: var(--y); width: var(--s, 1.1rem); height: var(--s, 1.1rem); margin: calc(var(--s, 1.1rem) / -2) 0 0 calc(var(--s, 1.1rem) / -2); opacity: 0;
                            background: radial-gradient(circle, #fff 0 9%, rgb(var(--tm-a, 255 208 96) / .6) 10% 22%, transparent 56%),
                                        linear-gradient(90deg, transparent, #fff 50%, transparent) center / 100% 14% no-repeat,
                                        linear-gradient(0deg, transparent, #fff 50%, transparent) center / 14% 100% no-repeat;
                            animation: z18-evt-destello var(--t, 4.5s) cubic-bezier(.4, 0, .2, 1) infinite; animation-delay: var(--w, 0s); }
        @keyframes z18-evt-destello { 0%, 22%, 100% { opacity: 0; transform: scale(.2) rotate(0deg); } 10% { opacity: 1; transform: scale(1.25) rotate(40deg); } }
        /* Burbuja / mota de luz que sube y se apaga (champagne, polvo de oro) */
        .z18-evt-burbuja { position: absolute; left: var(--x); top: var(--y); width: var(--s, .3rem); height: var(--s, .3rem); border-radius: 50%; opacity: 0;
                           background: rgb(255 255 255 / .9); box-shadow: 0 0 .35rem rgb(var(--tm-a, 255 208 96) / .9); animation: z18-evt-burbujea var(--t, 3s) linear infinite; animation-delay: var(--w, 0s); }
        @keyframes z18-evt-burbujea { 0% { transform: translate(0, 0) scale(.5); opacity: 0; } 18% { opacity: .95; } 100% { transform: translate(var(--dx, .35rem), var(--up, -2.6rem)) scale(1.1); opacity: 0; } }
        /* Guirnalda de luces (o de estrellas) en el borde de arriba: dos capas que titilan por turnos */
        .z18-evt-luces { position: absolute; left: 0; right: 0; top: 0; height: 1.5rem; }
        .z18-evt-luz { position: absolute; inset: 0; background-repeat: repeat-x; background-size: 96px 24px; animation: z18-evt-parpadea 1.5s cubic-bezier(.42, 0, .58, 1) infinite alternate; }
        .z18-evt-luz-b { animation-delay: -.75s; }
        @keyframes z18-evt-parpadea { from { opacity: .35; } to { opacity: 1; } }
        @keyframes z18-evt-centella { from { opacity: .12; transform: scale(.7); } to { opacity: 1; transform: scale(1.25); } }
        /* Chorro de chispas al tocar «Agregar al carrito» (lo arma efectoAlAgregar) */
        .z18-evt-pop { position: fixed; left: 0; top: 0; width: 0; height: 0; z-index: 70; pointer-events: none; }
        .z18-evt-pop i { position: absolute; left: -.22rem; top: -.22rem; width: .44rem; height: .44rem; border-radius: 50%; background: rgb(var(--k)); box-shadow: 0 0 .55rem rgb(var(--k) / .9);
                         animation: z18-evt-chorro .85s cubic-bezier(.12, .75, .3, 1) forwards; }
        .z18-evt-pop i:nth-child(3n) { border-radius: 0; rotate: 45deg; }
        @keyframes z18-evt-chorro { 0% { transform: translate(0, 0) scale(1); opacity: 1; } 100% { transform: translate(var(--dx), var(--dy)) scale(.25); opacity: 0; } }
        /* Los últimos 10 segundos de la cuenta regresiva: el cartel late a cada segundo */
        .z18-evt-ultimos .z18-evt-cuenta { animation: z18-evt-tictac 1s cubic-bezier(0, 0, .58, 1) infinite; }
        @keyframes z18-evt-tictac { 0% { transform: rotate(4deg) scale(1.24); } 100% { transform: rotate(4deg) scale(1); } }
        @media (prefers-reduced-motion: reduce) {
          .z18-evt-marco, .z18-evt-luz, .z18-evt-brindis .z18-evt-cuenta, .z18-evt-ultimos .z18-evt-cuenta { animation: none; }
          .z18-evt-brillo, .z18-evt-burbuja, .z18-evt-pop { display: none; }
          .z18-evt-destello { animation: none; opacity: .85; transform: scale(.8); }
        }
  `;
  const LOGOS_EN = ['#logo', 'footer img[alt^="Emblema"]', '#auth .safe-auth-top img'];     // dónde se usa el logo del evento: la cabecera, el pie y el logo chico de la barra de «Mi cuenta»
  const SOMBRA = 'drop' + '-shadow';                    // la función CSS de sombra con brillo, escrita partida a propósito: si el texto del archivo la trae entera, el compilador de Tailwind la toma por una clase y le suma una regla a tailwind.css
  const zona = (html, suave) => '<div class="z18-evt-zona' + (suave ? ' z18-evt-suave' : '') + '">' + html + '</div>';
  const estilo = (...pares) => pares.map(([k, v]) => k + ':' + v).join(';');                       // estilo(['--dx', '-9rem'], …): arma el texto del atributo style con pares [nombre, valor]
  let semilla = 7;                                                                             // «azar» fijo: el confeti y las estrellas quedan siempre en el mismo lugar
  const azar = () => (semilla = (semilla * 9301 + 49297) % 233280) / 233280;
  const reiniciarAzar = () => { semilla = 7; };
  const destello = (x, y, s, t, w) => '<i class="z18-evt-destello" style="' + estilo(['--x', x + '%'], ['--y', y + '%'], ['--s', s + 'rem'], ['--t', t + 's'], ['--w', w + 's']) + '"></i>';   // x e y: % del logo
  const burbuja = (x, y, s, t, w, dx, sube, clase) => '<i class="z18-evt-burbuja' + (clase ? ' ' + clase : '') + '" style="'
    + estilo(['--x', x], ['--y', y], ['--s', s + 'rem'], ['--t', t + 's'], ['--w', w + 's'], ['--dx', dx + 'rem'], ['--up', '-' + sube + 'rem']) + '"></i>';
  const luces = () => '<div class="z18-evt-luces"><i class="z18-evt-luz z18-evt-luz-a"></i><i class="z18-evt-luz z18-evt-luz-b"></i></div>';
  const PALETA = {};                                                                           // los colores de las chispas de cada evento (los anota armarCapa); Navidad y Neón usan los de la marca
  const COLORES_BASE = ['var(--z-fire, 255 85 0)', 'var(--z-gold, 255 183 0)', '255 255 255'];
  const avisar = (nombre, detalle) => { try { document.dispatchEvent(new CustomEvent(nombre, { detail: detalle || {} })); } catch (e) { /* un aviso nunca rompe nada */ } };
  const sinMovimiento = () => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  /* Un chorro de 12 chispas que sale del punto (x, y) de la pantalla (al tocar «Agregar» y al tocar el logo) */
  const chispas = (x, y, colores) => {
    const pop = document.createElement('div');
    pop.className = 'z18-evt-pop';
    pop.setAttribute('aria-hidden', 'true');
    pop.style.cssText = 'left:' + x + 'px;top:' + y + 'px';
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * 6.2832 + azar() * .4, d = 2.2 + azar() * 2;
      const p = document.createElement('i');
      p.style.cssText = estilo(['--dx', (Math.cos(a) * d).toFixed(2) + 'rem'], ['--dy', (Math.sin(a) * d - .8).toFixed(2) + 'rem'], ['--k', colores[i % colores.length]]);
      pop.appendChild(p);
    }
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 950);
  };

  /* Cuenta regresiva hasta la medianoche (hora de Montevideo = UTC−3) del día c.hasta = [año, mes, día]: «Faltan 3d 04:12:09» (el reloj es el del aparato del cliente).
     Llegada la hora el cartel pasa a c.ya y la capa recibe z18-evt-brindis (en Año Nuevo: función extra de fuegos artificiales). */
  const cuentaRegresiva = (capa, c) => {
    const chip = document.createElement('span');
    chip.className = 'z18-evt-cuenta';
    capa.appendChild(chip);
    const meta = Date.UTC(c.hasta[0], c.hasta[1] - 1, c.hasta[2], 3, 0, 0);
    const dos = n => (n < 10 ? '0' : '') + n;
    let reloj = 0, faltaba = null;                                       // faltaba: ¿faltaba tiempo en la pasada anterior? (así se nota el instante exacto de la medianoche)
    const pintar = () => {                                               // true mientras falte tiempo
      const falta = meta - Date.now();
      if (!(falta > 0)) {
        chip.textContent = c.ya; capa.classList.add('z18-evt-brindis'); capa.classList.remove('z18-evt-ultimos');
        if (faltaba === true && falta > -15000) avisar('z18-brindis', {});     // la hora llegó con la página abierta (si volvés a la pestaña mucho después, no se festeja de golpe)
        faltaba = false;
        return false;
      }
      capa.classList.remove('z18-evt-brindis');
      capa.classList.toggle('z18-evt-ultimos', falta <= 10000);
      if (falta <= 10000) avisar('z18-tic', { falta });
      faltaba = true;
      const s = Math.floor(falta / 1000), d = Math.floor(s / 86400);
      chip.textContent = c.antes + ' ' + (d ? d + 'd ' : '') + dos(Math.floor(s % 86400 / 3600)) + ':' + dos(Math.floor(s % 3600 / 60)) + ':' + dos(s % 60);
      return true;
    };
    const seguir = () => { if (pintar()) reloj = setTimeout(seguir, 1000 - (Date.now() % 1000) + 20); };
    seguir();
    return () => clearTimeout(reloj);
  };

  /* Chorro de chispas del color del evento al tocar un botón «Agregar» (clic en [data-add]): un adorno que nunca toca el pedido (el oyente solo mira y dibuja; con «reducir movimiento» no se arma) */
  const efectoAlAgregar = (ctx, colores) => {
    if (ctx.reducedMotion || !colores.length) return () => {};
    const alClic = e => {
      try {
        const b = e.target && e.target.closest && e.target.closest('[data-add]');
        if (!b) return;
        const r = b.getBoundingClientRect(), x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2;      // con el teclado el clic no trae posición: sale del centro del botón
        chispas(x, y, colores);
      } catch (err) { /* un adorno nunca rompe el pedido */ }
    };
    document.addEventListener('click', alClic, true);
    return () => { document.removeEventListener('click', alClic, true); document.querySelectorAll('.z18-evt-pop').forEach(n => n.remove()); };
  };

  /* Arma la capa del evento y la pone al principio de la cabecera (queda detrás del logo y los textos). opciones: { cuenta: {hasta, antes, ya}, sobre: html de los destellos sobre el logo, pop: colores del chorro }.
     Los efectos sobre el logo (flota, brillo, destellos) solo se ponen cuando el logo DEL EVENTO cargó (se pide el mismo archivo que usa la cabecera, así sale de la caché): si falta, la cabecera
     queda con el logo de siempre y sin esos adornos, que están medidos para el dibujo del evento. Devuelve la limpieza que corre el gestor al apagar el evento. */
  const armarCapa = (ctx, k, html, opciones) => {
    if (!ctx.header) return null;
    const ev = EVENTS[k], op = opciones || {}, limpiezas = [];
    PALETA[k] = op.pop || [];
    const capa = document.createElement('div');
    capa.className = 'z18-evt-capa';
    capa.setAttribute('aria-hidden', 'true');
    capa.innerHTML = html;
    const s = document.createElement('span');
    s.className = 'z18-evt-sello';
    s.textContent = ev.sello;
    capa.appendChild(s);
    ctx.add(capa, ctx.header, true);
    if (op.cuenta) limpiezas.push(cuentaRegresiva(capa, op.cuenta));
    const img = document.getElementById('logo'), marco = img && img.parentElement;
    if (marco && ev.logo) {
      const sonda = new Image();
      sonda.onload = () => {
        if (!capa.isConnected) return;                                   // el evento se apagó mientras tanto
        const sobre = document.createElement('div');
        sobre.className = 'z18-evt-sobre';
        sobre.innerHTML = '<div class="z18-evt-brillo"></div>' + (op.sobre || '');
        const molde = 'url("' + ev.logo + '")', b = sobre.firstChild.style;
        b.setProperty('-webkit-mask-image', molde);
        b.setProperty('mask-image', molde);
        ctx.add(sobre, marco);
        marco.classList.add('z18-evt-marco');
      };
      sonda.src = ev.logo;
    }
    limpiezas.push(() => { if (marco) marco.classList.remove('z18-evt-marco'); });
    limpiezas.push(efectoAlAgregar(ctx, op.pop || []));
    return () => limpiezas.forEach(f => { try { f(); } catch (e) { /* nada */ } });
  };

  /* ───────────────────────────── REGISTRO DE EVENTOS (los mods) ─────────────────────────────
     Solo para lo que un archivo de CSS no puede hacer: decorado dinámico y logo propio. Un evento SIN entrada acá funciona igual, solo con su sección de styles.css
     (ver «SUMAR OTRO EVENTO» arriba). Un evento con entrada acá no necesita nada más que lo que ya tiene Navidad. */
  const EVENTS = {

    navidad: {
      nombre: 'Navidad',
      emoji: '🎄',                                    // lo muestra el interruptor de «Mi cuenta»
      logo: 'assets/logo-navidad.webp',               // el logo especial del evento (si el archivo falta, quedan los logos de siempre)
      logoEn: ['#logo', 'footer img[alt^="Emblema"]', '#auth .safe-auth-top img'], // dónde se usa (selectores CSS de <img>): la cabecera, el pie y el logo chico de la barra de «Mi cuenta»
      /* Solo el decorado dinámico de abajo: la paleta, la guirnalda, la nieve, los emojis y los paneles (el tema) están en styles.css, sección «EVENTO · NAVIDAD».
         Los colores salen de las mismas variables --nav-* (con un valor de respaldo por si faltaran). */
      css: `
        /* Capa decorativa dentro de la cabecera: absoluta, sin clics y detrás del contenido → no mueve nada (cero CLS) */
        .z18-evt-capa { position: absolute; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; }
        .z18-evt-copo { position: absolute; top: -1.6rem; left: var(--x); font-size: var(--s); line-height: 1; color: #fff; opacity: 0;
                        text-shadow: 0 0 8px rgb(255 255 255 / .85); animation: z18-evt-caida var(--d) linear infinite; animation-delay: var(--w); }
        html[data-theme="light"] .z18-evt-copo { color: #fff; text-shadow: 0 0 2px rgb(70 125 155 / .9), 0 0 8px rgb(120 180 210 / .8); }
        @keyframes z18-evt-caida {
          0%   { transform: translate(0, 0) rotate(0deg); opacity: 0; }
          10%  { opacity: .9; }
          50%  { transform: translate(18px, 30vh) rotate(180deg); }
          90%  { opacity: .9; }
          100% { transform: translate(-14px, 62vh) rotate(360deg); opacity: 0; }
        }
        .z18-evt-sello { position: absolute; top: 1.7rem; left: .6rem; padding: .1rem .55rem; border-radius: 9999px;
                         font: 400 .82rem/1.25 'Bebas Neue', sans-serif; letter-spacing: .08em; color: #fff;
                         background: linear-gradient(135deg, rgb(var(--nav-rojo, 214 40 57)), rgb(var(--nav-rojo-hondo, 150 18 38)));
                         box-shadow: 0 2px 12px rgb(var(--nav-rojo, 214 40 57) / .55), 0 0 0 1px rgb(var(--nav-oro, 255 200 69) / .85); transform: rotate(-4deg); }
        @media (prefers-reduced-motion: reduce) { .z18-evt-copo { display: none; } }
      `,
      js(ctx) {
        if (!ctx.header) return;
        const capa = document.createElement('div');
        capa.className = 'z18-evt-capa';
        capa.setAttribute('aria-hidden', 'true');
        if (!ctx.reducedMotion) {
          const COPOS = ['❅', '❆', '❅', '❆', '❅', '❆'];                             // copos grandes cayendo despacio por la cabecera (❅ ❆ nunca se dibujan como emoji: toman el color del texto)
          COPOS.forEach((glifo, i) => {
            const c = document.createElement('span');
            c.className = 'z18-evt-copo';
            c.textContent = glifo;
            c.style.cssText = `--x:${6 + i * 16 + Math.random() * 8}%;--s:${.9 + Math.random() * 0.9}rem;--d:${9 + Math.random() * 7}s;--w:-${Math.random() * 14}s`;
            capa.appendChild(c);
          });
        }
        const sello = document.createElement('span');
        sello.className = 'z18-evt-sello';
        sello.textContent = '🎄 Especial Navidad';
        capa.appendChild(sello);
        ctx.add(capa, ctx.header, true);                                            // al principio de la cabecera: queda detrás del logo y los textos
      }
    },

    /* ── Edición Neón 🌴 (la semana del estreno: ver CALENDARIO) ──
       Un atardecer de neón de los 80: sol retro con franjas detrás del logo, piso de rejilla que avanza, palmeras y un sello. Todo dibujado con CSS y SVG propios (sin imágenes que subir) y sin logo
       propio: el logo de siempre se queda. La paleta, los emojis y los paneles (el tema) están en styles.css, sección «EVENTO · EDICIÓN NEÓN»; acá solo el decorado de la cabecera.
       Es la ambientación del estreno de GTA 6 (atardecer de neón de Miami en los 80), con dibujo propio: NO usa el logo, los personajes ni las imágenes del juego (son marca y obra de sus dueños);
       el nombre aparece solo como texto en el sello, de referencia al estreno. */
    estreno: {
      nombre: 'Neón',
      emoji: '🌴',                                    // lo muestra el interruptor de «Mi cuenta»: «🌴 Tema de Neón»
      sello: '🌴 Estreno GTA 6',                       // el texto de la etiqueta inclinada de la cabecera (cambialo acá): solo texto, como referencia al estreno
      css: `
        /* Capa decorativa dentro de la cabecera: absoluta, sin clics y detrás del contenido → no mueve nada (cero CLS) */
        .z18-evt-capa { position: absolute; inset: 0; z-index: 0; overflow: hidden; pointer-events: none;
                        --suelo: 6.2rem; --logo: 11rem; --palma: clamp(8rem, 26vw, 13rem); }
        @media (min-width: 640px) { .z18-evt-capa { --logo: 13rem; } }                       /* el alto del logo de la cabecera (11 rem y, desde 640 px, 13 rem): el sol se centra detrás de él */
        /* Cielo: resplandor rosa sobre el horizonte */
        .z18-evt-cielo { position: absolute; left: 0; right: 0; top: 0; bottom: var(--suelo);
                         background: radial-gradient(ellipse 55% 75% at 50% 100%, rgb(var(--est-rosa, 255 45 149) / .4), transparent 72%); }
        /* Sol retro DETRÁS del logo (1,5 veces más grande: alrededor del logo queda el aro del sol): amarillo, naranja y rosa, vaciado en franjas hacia abajo y desvaneciéndose antes del título */
        .z18-evt-sol { position: absolute; left: 50%; top: calc(2.5rem + var(--logo) / 2); width: calc(var(--logo) * 1.5); height: calc(var(--logo) * 1.5);
                       margin: calc(var(--logo) * -.75) 0 0 calc(var(--logo) * -.75); border-radius: 50%; opacity: .95;
                       background: linear-gradient(180deg, #ffe27a 0%, #ff9a3c 28%, #ff3d8f 60%, rgb(165 47 212 / 0) 100%);
                       -webkit-mask-image: linear-gradient(180deg, #000 0 58%, transparent 58% 62%, #000 62% 68%, transparent 68% 74%, #000 74% 80%, transparent 80% 87%, #000 87%);
                               mask-image: linear-gradient(180deg, #000 0 58%, transparent 58% 62%, #000 62% 68%, transparent 68% 74%, #000 74% 80%, transparent 80% 87%, #000 87%); }
        /* Piso: línea de horizonte de neón y una rejilla en perspectiva que avanza hacia quien mira */
        .z18-evt-suelo { position: absolute; left: 0; right: 0; bottom: 0; height: var(--suelo); overflow: hidden; perspective: 8rem; perspective-origin: 50% 0;
                         background: linear-gradient(180deg, rgb(var(--est-violeta, 124 58 237) / .5), rgb(var(--est-noche, 22 6 44) / .2));
                         border-top: 2px solid rgb(var(--est-rosa, 255 45 149)); box-shadow: 0 -2px 16px rgb(var(--est-rosa, 255 45 149) / .7); }
        .z18-evt-rejilla { position: absolute; left: -70%; right: -70%; top: 0; height: 320%; transform-origin: 50% 0; transform: rotateX(64deg);
                           background-image: linear-gradient(rgb(var(--est-rosa, 255 45 149) / .9) 0 2px, transparent 2px), linear-gradient(90deg, rgb(var(--est-rosa, 255 45 149) / .9) 0 2px, transparent 2px);
                           background-size: 2.6rem 2.6rem; background-position: 50% 0;
                           -webkit-mask-image: linear-gradient(180deg, transparent, #000 35%); mask-image: linear-gradient(180deg, transparent, #000 35%);
                           animation: z18-evt-avance 2.2s linear infinite; }
        @keyframes z18-evt-avance { from { transform: rotateX(64deg) translateY(0); } to { transform: rotateX(64deg) translateY(2.6rem); } }
        /* Palmeras: silueta a cada lado (en celular, en los bordes; en pantalla ancha, a los costados de la columna del contenido) */
        .z18-evt-palma { position: absolute; bottom: 0; left: clamp(-1rem, calc(50% - 27rem), 40vw); height: var(--palma); width: auto; aspect-ratio: 120 / 220; fill: var(--est-palma, #0b0420); opacity: .95; }
        .z18-evt-palma-der { left: auto; right: clamp(-1rem, calc(50% - 27rem), 40vw); transform: scaleX(-1); }
        .z18-evt-sello { position: absolute; top: 1.7rem; left: .6rem; padding: .1rem .55rem; border-radius: 9999px;
                         font: 400 .82rem/1.25 'Bebas Neue', sans-serif; letter-spacing: .08em; color: #fff;
                         background: linear-gradient(135deg, rgb(var(--est-rosa-boton, 214 0 116)), rgb(var(--est-violeta, 124 58 237)));
                         box-shadow: 0 2px 12px rgb(var(--est-rosa, 255 45 149) / .55), 0 0 0 1px rgb(var(--est-cian, 56 224 255) / .9); transform: rotate(-4deg); }
        @media (prefers-reduced-motion: reduce) { .z18-evt-rejilla { animation: none; } }
      `,
      js(ctx) {
        if (!ctx.header) return;
        const FRONDA = 'M0 0C18-20 40-16 54 10C40-2 20-4 0 0Z';                       // una hoja de palmera (arco que cae); las 8 salen de girarla y espejarla
        const palmera = lado => '<svg class="z18-evt-palma' + (lado ? ' z18-evt-palma-der' : '') + '" viewBox="0 0 120 220" focusable="false" aria-hidden="true">'
          + '<path d="M52 220C53 172 52 122 57 66L64 66C63 124 64 174 67 220Z"/>'
          + [-72, -38, -4, 34].map(a => '<path d="' + FRONDA + '" transform="translate(60 64) rotate(' + a + ')"/><path d="' + FRONDA + '" transform="translate(60 64) scale(-1 1) rotate(' + a + ')"/>').join('')
          + '</svg>';
        const capa = document.createElement('div');
        capa.className = 'z18-evt-capa';
        capa.setAttribute('aria-hidden', 'true');
        capa.innerHTML = '<div class="z18-evt-cielo"></div><i class="z18-evt-sol"></i><div class="z18-evt-suelo"><i class="z18-evt-rejilla"></i></div>' + palmera(false) + palmera(true);
        const sello = document.createElement('span');
        sello.className = 'z18-evt-sello';
        sello.textContent = EVENTS.estreno.sello;
        capa.appendChild(sello);
        ctx.add(capa, ctx.header, true);                                            // al principio de la cabecera: queda detrás del logo y los textos
      }
    },

    /* ── Nochebuena 🌙 (ver CALENDARIO) ──
       La noche del 24 de diciembre. Cielo azul profundo con estrellas que centellean y luciérnagas, un pueblito con las ventanas encendidas y arbolitos de luces, fuegos artificiales de lejos,
       guirnalda de focos, un brillo sobre la estrella del árbol del logo y un halo sobre su luna. Cuenta regresiva hasta las 00:00 del 25: a la medianoche suenan las doce campanadas,
       hay brindis de fuegos y el cartel dice «¡Feliz Navidad!». De vez en cuando Papá Noel cruza volando frente a una luna enorme (ver «santaLuna», más abajo).
       Los fuegos artificiales son los de Año Nuevo (mismas listas: cada fuego es un cohete y un estallido, fáciles de tocar). Paleta y emojis en styles.css, sección «EVENTO · NOCHEBUENA». */
    nochebuena: {
      nombre: 'Nochebuena',
      emoji: '🌙',                                    // lo muestra el interruptor de «Mi cuenta»: «🌙 Tema de Nochebuena»
      sello: '🎄 Feliz Nochebuena',                   // el texto de la etiqueta inclinada de la cabecera (cambialo acá)
      logo: 'logo-nochebuena.webp',                   // el logo del evento: en la RAÍZ del repositorio, junto a logo.webp (si el archivo falta, quedan los logos de siempre)
      logoEn: LOGOS_EN,
      css: CSS_CAPA + `
        /* Cielo: tres resplandores (menta arriba, oro abajo al centro y rojo a la izquierda) que se apagan hacia abajo */
        .z18-evt-cielo { height: 17rem; background: radial-gradient(ellipse 62% 66% at 50% 0%, rgb(var(--tm-c, 120 220 160) / .2), transparent 72%), radial-gradient(ellipse 46% 40% at 50% 100%, rgb(var(--tm-a, 255 196 92) / .2), transparent 72%),
                                                   radial-gradient(ellipse 42% 62% at 4% 46%, rgb(var(--tm-b, 255 92 104) / .15), transparent 72%);
                         -webkit-mask-image: linear-gradient(#000 62%, transparent); mask-image: linear-gradient(#000 62%, transparent); }
        .z18-evt-luz-a { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 24' width='96' height='24'%3E%3Cpath d='M0 3Q12 13 24 3Q36 13 48 3Q60 13 72 3Q84 13 96 3' fill='none' stroke='%23b58a3a' stroke-width='1.3'/%3E%3Ccircle cx='12' cy='14' r='8' fill='%23ff4d5a' opacity='.28'/%3E%3Crect x='10.7' y='7.4' width='2.6' height='3.4' rx='.6' fill='%235b4a22'/%3E%3Cellipse cx='12' cy='13.6' rx='3' ry='3.7' fill='%23ff4d5a'/%3E%3Ccircle cx='11' cy='12.5' r='.95' fill='%23fff' opacity='.75'/%3E%3Ccircle cx='60' cy='14' r='8' fill='%233ddc84' opacity='.28'/%3E%3Crect x='58.7' y='7.4' width='2.6' height='3.4' rx='.6' fill='%235b4a22'/%3E%3Cellipse cx='60' cy='13.6' rx='3' ry='3.7' fill='%233ddc84'/%3E%3Ccircle cx='59' cy='12.5' r='.95' fill='%23fff' opacity='.75'/%3E%3C/svg%3E"); }
        .z18-evt-luz-b { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 24' width='96' height='24'%3E%3Cpath d='M0 3Q12 13 24 3Q36 13 48 3Q60 13 72 3Q84 13 96 3' fill='none' stroke='%23b58a3a' stroke-width='1.3'/%3E%3Ccircle cx='36' cy='14' r='8' fill='%23ffc845' opacity='.28'/%3E%3Crect x='34.7' y='7.4' width='2.6' height='3.4' rx='.6' fill='%235b4a22'/%3E%3Cellipse cx='36' cy='13.6' rx='3' ry='3.7' fill='%23ffc845'/%3E%3Ccircle cx='35' cy='12.5' r='.95' fill='%23fff' opacity='.75'/%3E%3Ccircle cx='84' cy='14' r='8' fill='%23ffd98a' opacity='.28'/%3E%3Crect x='82.7' y='7.4' width='2.6' height='3.4' rx='.6' fill='%235b4a22'/%3E%3Cellipse cx='84' cy='13.6' rx='3' ry='3.7' fill='%23ffd98a'/%3E%3Ccircle cx='83' cy='12.5' r='.95' fill='%23fff' opacity='.75'/%3E%3C/svg%3E"); }
        /* Estrellitas del cielo: puntos de luz que centellean (blancas, doradas y verde menta) */
        .z18-evt-estr { position: absolute; left: var(--x); top: var(--y); width: var(--s); height: var(--s); border-radius: 50%; background: rgb(var(--k)); opacity: .2;
                        box-shadow: 0 0 .4rem rgb(var(--k) / .9); animation: z18-evt-centella var(--t) cubic-bezier(.42, 0, .58, 1) infinite alternate; animation-delay: var(--w); }
        /* Luciérnagas: motas de luz tibia que aparecen, vagan despacio y se apagan */
        .z18-evt-luciernaga { position: absolute; left: var(--x); top: var(--y); width: var(--s); height: var(--s); border-radius: 50%; background: rgb(var(--k)); opacity: 0;
                              box-shadow: 0 0 .5rem .12rem rgb(var(--k) / .7); animation: z18-evt-vaga var(--t) cubic-bezier(.45, 0, .55, 1) infinite; animation-delay: var(--w); }
        @keyframes z18-evt-vaga {
          0% { opacity: 0; transform: translate(0, 0); }
          12% { opacity: .95; }
          35% { transform: translate(calc(var(--dx) * .7), calc(var(--dy) * -.6)); }
          50% { opacity: .35; }
          65% { opacity: .95; transform: translate(var(--dx), var(--dy)); }
          88% { opacity: .9; }
          100% { opacity: 0; transform: translate(calc(var(--dx) * .3), calc(var(--dy) * 1.4)); }
        }
        /* El pueblito: casas, una iglesia y arbolitos recortados en el pie de la zona (la silueta es una máscara: su color es --tm-aldea). Dos capas de ventanas y luces titilan por turnos */
        .z18-evt-aldea { position: absolute; left: 0; right: 0; bottom: 0; height: 4rem; --aldea-casas: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 64' width='640' height='64'%3E%3Cg fill='%23000'%3E%3Crect x='201' y='23' width='38' height='34'/%3E%3Cpath d='M198 23.6L220 9L242 23.6Z'/%3E%3Crect x='208.3' y='10.4' width='5.2' height='12.6'/%3E%3Crect x='185.4' y='52' width='3.2' height='5'/%3E%3Cpath d='M175 54L187 36L199 54Z'/%3E%3Cpath d='M177.4 43.2L187 25.2L196.6 43.2Z'/%3E%3Cpath d='M179.8 32.4L187 14.4L194.2 32.4Z'/%3E%3Crect x='130' y='32' width='40' height='25'/%3E%3Cpath d='M127 32.6L150 20L173 32.6Z'/%3E%3Crect x='157' y='21.2' width='5.2' height='10.8'/%3E%3Crect x='116.4' y='52' width='3.2' height='5'/%3E%3Cpath d='M109 54L118 40.5L127 54Z'/%3E%3Cpath d='M110.8 45.9L118 32.4L125.2 45.9Z'/%3E%3Cpath d='M112.6 37.8L118 24.3L123.4 37.8Z'/%3E%3Crect x='54' y='35' width='28' height='22'/%3E%3Cpath d='M51 35.5L68 24L85 35.5Z'/%3E%3Crect x='79' y='17' width='15' height='40'/%3E%3Cpath d='M77 17.5L86.5 2L96 17.5Z'/%3E%3Crect x='86' y='-3' width='1.1' height='6'/%3E%3Crect x='84.3' y='-1' width='4.5' height='1.1'/%3E%3Crect x='30.4' y='52' width='3.2' height='5'/%3E%3Cpath d='M21 54L32 37.8L43 54Z'/%3E%3Cpath d='M23.2 44.3L32 28.1L40.8 44.3Z'/%3E%3Cpath d='M25.4 34.6L32 18.4L38.6 34.6Z'/%3E%3Crect x='415.4' y='52' width='3.2' height='5'/%3E%3Cpath d='M406 54L417 37.8L428 54Z'/%3E%3Cpath d='M408.2 44.3L417 28.1L425.8 44.3Z'/%3E%3Cpath d='M410.4 34.6L417 18.4L423.6 34.6Z'/%3E%3Crect x='437.4' y='52' width='3.2' height='5'/%3E%3Cpath d='M429.5 54L439 40.5L448.5 54Z'/%3E%3Cpath d='M431.4 45.9L439 32.4L446.6 45.9Z'/%3E%3Cpath d='M433.3 37.8L439 24.3L444.7 37.8Z'/%3E%3Crect x='456' y='32' width='40' height='25'/%3E%3Cpath d='M453 32.6L476 20L499 32.6Z'/%3E%3Crect x='463.8' y='21.2' width='5.2' height='10.8'/%3E%3Crect x='508.4' y='52' width='3.2' height='5'/%3E%3Cpath d='M500 54L510 39.1L520 54Z'/%3E%3Cpath d='M502 45.1L510 30.2L518 45.1Z'/%3E%3Cpath d='M504 36.2L510 21.3L516 36.2Z'/%3E%3Crect x='525' y='25' width='42' height='32'/%3E%3Cpath d='M522 25.6L546 10L570 25.6Z'/%3E%3Crect x='553.5' y='11.5' width='5.2' height='13.5'/%3E%3Crect x='582.4' y='52' width='3.2' height='5'/%3E%3Cpath d='M573 54L584 36.9L595 54Z'/%3E%3Cpath d='M575.2 43.7L584 26.6L592.8 43.7Z'/%3E%3Cpath d='M577.4 33.5L584 16.4L590.6 33.5Z'/%3E%3Crect x='604' y='36' width='26' height='21'/%3E%3Cpath d='M601 36.6L617 26L633 36.6Z'/%3E%3Crect x='620.6' y='27' width='5.2' height='9'/%3E%3Crect x='0' y='57' width='640' height='7'/%3E%3C/g%3E%3C/svg%3E"); }
        @media (min-width: 640px) { .z18-evt-aldea { height: 5rem; } }
        .z18-evt-casas, .z18-evt-vent { position: absolute; inset: 0; background-repeat: repeat-x; background-position: 50% 100%; background-size: auto 100%; }
        .z18-evt-casas { background-color: rgb(var(--tm-aldea, 7 10 31) / var(--tm-aldea-a, 1)); -webkit-mask-image: var(--aldea-casas); mask-image: var(--aldea-casas);
                         -webkit-mask-repeat: repeat-x; mask-repeat: repeat-x; -webkit-mask-position: 50% 100%; mask-position: 50% 100%; -webkit-mask-size: auto 100%; mask-size: auto 100%; }
        .z18-evt-vent { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 64' width='640' height='64'%3E%3Ccircle cx='223.8' cy='32.5' r='6.6' fill='%23ffc65a' opacity='.17'/%3E%3Crect x='220.3' y='29' width='7' height='7' rx='1.3' fill='%23ffc65a' stroke='%23ffe6a6' stroke-width='1'/%3E%3Cpath d='M223.8 29V36M220.3 32.5H227.3' stroke='%23c47a1c' stroke-width='.6' opacity='.7'/%3E%3Ccircle cx='180.8' cy='46.8' r='4.2' fill='%23fff1c2' opacity='.24'/%3E%3Ccircle cx='180.8' cy='46.8' r='1.9' fill='%23fff1c2'/%3E%3Ccircle cx='190.8' cy='46.8' r='4.2' fill='%235aa8ff' opacity='.24'/%3E%3Ccircle cx='190.8' cy='46.8' r='1.9' fill='%235aa8ff'/%3E%3Ccircle cx='188.8' cy='38.4' r='4.2' fill='%234fe39a' opacity='.24'/%3E%3Ccircle cx='188.8' cy='38.4' r='1.9' fill='%234fe39a'/%3E%3Ccircle cx='190.4' cy='26.4' r='4.2' fill='%23ffc447' opacity='.24'/%3E%3Ccircle cx='190.4' cy='26.4' r='1.9' fill='%23ffc447'/%3E%3Ccircle cx='140.4' cy='44' r='6.6' fill='%23ffc65a' opacity='.17'/%3E%3Crect x='136.9' y='40.5' width='7' height='7' rx='1.3' fill='%23ffc65a' stroke='%23ffe6a6' stroke-width='1'/%3E%3Cpath d='M140.4 40.5V47.5M136.9 44H143.9' stroke='%23c47a1c' stroke-width='.6' opacity='.7'/%3E%3Ccircle cx='122' cy='50.4' r='4.2' fill='%23ff5a64' opacity='.24'/%3E%3Ccircle cx='122' cy='50.4' r='1.9' fill='%23ff5a64'/%3E%3Ccircle cx='119' cy='42.3' r='4.2' fill='%23fff1c2' opacity='.24'/%3E%3Ccircle cx='119' cy='42.3' r='1.9' fill='%23fff1c2'/%3E%3Ccircle cx='120.9' cy='33.3' r='4.2' fill='%235aa8ff' opacity='.24'/%3E%3Ccircle cx='120.9' cy='33.3' r='1.9' fill='%235aa8ff'/%3E%3Ccircle cx='62' cy='46' r='7.6' fill='%23ffc65a' opacity='.17'/%3E%3Crect x='59.5' y='42' width='5' height='8' rx='1.3' fill='%23ffc65a' stroke='%23ffe6a6' stroke-width='1'/%3E%3Cpath d='M62 42V50M59.5 46H64.5' stroke='%23c47a1c' stroke-width='.6' opacity='.7'/%3E%3Ccircle cx='86.5' cy='27.5' r='6.6' fill='%23ffc65a' opacity='.17'/%3E%3Crect x='83.5' y='24' width='6' height='7' rx='1.3' fill='%23ffc65a' stroke='%23ffe6a6' stroke-width='1'/%3E%3Cpath d='M86.5 24V31M83.5 27.5H89.5' stroke='%23c47a1c' stroke-width='.6' opacity='.7'/%3E%3Ccircle cx='33.2' cy='49.7' r='4.2' fill='%234fe39a' opacity='.24'/%3E%3Ccircle cx='33.2' cy='49.7' r='1.9' fill='%234fe39a'/%3E%3Ccircle cx='30.5' cy='37.8' r='4.2' fill='%23ffc447' opacity='.24'/%3E%3Ccircle cx='30.5' cy='37.8' r='1.9' fill='%23ffc447'/%3E%3Ccircle cx='28.8' cy='27' r='4.2' fill='%23ff5a64' opacity='.24'/%3E%3Ccircle cx='28.8' cy='27' r='1.9' fill='%23ff5a64'/%3E%3Ccircle cx='411.3' cy='47.5' r='4.2' fill='%23fff1c2' opacity='.24'/%3E%3Ccircle cx='411.3' cy='47.5' r='1.9' fill='%23fff1c2'/%3E%3Ccircle cx='420.3' cy='47.5' r='4.2' fill='%235aa8ff' opacity='.24'/%3E%3Ccircle cx='420.3' cy='47.5' r='1.9' fill='%235aa8ff'/%3E%3Ccircle cx='418.5' cy='40' r='4.2' fill='%234fe39a' opacity='.24'/%3E%3Ccircle cx='418.5' cy='40' r='1.9' fill='%234fe39a'/%3E%3Ccircle cx='420.2' cy='29.2' r='4.2' fill='%23ffc447' opacity='.24'/%3E%3Ccircle cx='420.2' cy='29.2' r='1.9' fill='%23ffc447'/%3E%3Ccircle cx='443.1' cy='50.4' r='4.2' fill='%23ff5a64' opacity='.24'/%3E%3Ccircle cx='443.1' cy='50.4' r='1.9' fill='%23ff5a64'/%3E%3Ccircle cx='440.2' cy='42.3' r='4.2' fill='%23fff1c2' opacity='.24'/%3E%3Ccircle cx='440.2' cy='42.3' r='1.9' fill='%23fff1c2'/%3E%3Ccircle cx='442' cy='33.3' r='4.2' fill='%235aa8ff' opacity='.24'/%3E%3Ccircle cx='442' cy='33.3' r='1.9' fill='%235aa8ff'/%3E%3Ccircle cx='485.6' cy='44' r='6.6' fill='%23ffc65a' opacity='.17'/%3E%3Crect x='482.1' y='40.5' width='7' height='7' rx='1.3' fill='%23ffc65a' stroke='%23ffe6a6' stroke-width='1'/%3E%3Cpath d='M485.6 40.5V47.5M482.1 44H489.1' stroke='%23c47a1c' stroke-width='.6' opacity='.7'/%3E%3Ccircle cx='511.2' cy='50' r='4.2' fill='%234fe39a' opacity='.24'/%3E%3Ccircle cx='511.2' cy='50' r='1.9' fill='%234fe39a'/%3E%3Ccircle cx='508.7' cy='39.2' r='4.2' fill='%23ffc447' opacity='.24'/%3E%3Ccircle cx='508.7' cy='39.2' r='1.9' fill='%23ffc447'/%3E%3Ccircle cx='506.9' cy='29.2' r='4.2' fill='%23ff5a64' opacity='.24'/%3E%3Ccircle cx='506.9' cy='29.2' r='1.9' fill='%23ff5a64'/%3E%3Ccircle cx='550.2' cy='46.1' r='6.6' fill='%23ffc65a' opacity='.17'/%3E%3Crect x='546.7' y='42.6' width='7' height='7' rx='1.3' fill='%23ffc65a' stroke='%23ffe6a6' stroke-width='1'/%3E%3Cpath d='M550.2 42.6V49.6M546.7 46.1H553.7' stroke='%23c47a1c' stroke-width='.6' opacity='.7'/%3E%3Ccircle cx='578.3' cy='47.2' r='4.2' fill='%23fff1c2' opacity='.24'/%3E%3Ccircle cx='578.3' cy='47.2' r='1.9' fill='%23fff1c2'/%3E%3Ccircle cx='587.3' cy='47.2' r='4.2' fill='%235aa8ff' opacity='.24'/%3E%3Ccircle cx='587.3' cy='47.2' r='1.9' fill='%235aa8ff'/%3E%3Ccircle cx='585.5' cy='39.2' r='4.2' fill='%234fe39a' opacity='.24'/%3E%3Ccircle cx='585.5' cy='39.2' r='1.9' fill='%234fe39a'/%3E%3Ccircle cx='587.2' cy='27.8' r='4.2' fill='%23ffc447' opacity='.24'/%3E%3Ccircle cx='587.2' cy='27.8' r='1.9' fill='%23ffc447'/%3E%3C/svg%3E"); animation: z18-evt-parpadea 3.6s cubic-bezier(.42, 0, .58, 1) infinite alternate; }
        .z18-evt-vent-b { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 64' width='640' height='64'%3E%3Ccircle cx='223.8' cy='45.2' r='6.6' fill='%23ffc65a' opacity='.17'/%3E%3Crect x='220.3' y='41.7' width='7' height='7' rx='1.3' fill='%23ffc65a' stroke='%23ffe6a6' stroke-width='1'/%3E%3Cpath d='M223.8 41.7V48.7M220.3 45.2H227.3' stroke='%23c47a1c' stroke-width='.6' opacity='.7'/%3E%3Ccircle cx='188.2' cy='49.2' r='4.2' fill='%23ffc447' opacity='.24'/%3E%3Ccircle cx='188.2' cy='49.2' r='1.9' fill='%23ffc447'/%3E%3Ccircle cx='185.2' cy='36' r='4.2' fill='%23ff5a64' opacity='.24'/%3E%3Ccircle cx='185.2' cy='36' r='1.9' fill='%23ff5a64'/%3E%3Ccircle cx='183.6' cy='24' r='4.2' fill='%23fff1c2' opacity='.24'/%3E%3Ccircle cx='183.6' cy='24' r='1.9' fill='%23fff1c2'/%3E%3Ccircle cx='159.6' cy='44' r='6.6' fill='%23ffc65a' opacity='.17'/%3E%3Crect x='156.1' y='40.5' width='7' height='7' rx='1.3' fill='%23ffc65a' stroke='%23ffe6a6' stroke-width='1'/%3E%3Cpath d='M159.6 40.5V47.5M156.1 44H163.1' stroke='%23c47a1c' stroke-width='.6' opacity='.7'/%3E%3Ccircle cx='114' cy='48.6' r='4.2' fill='%235aa8ff' opacity='.24'/%3E%3Ccircle cx='114' cy='48.6' r='1.9' fill='%235aa8ff'/%3E%3Ccircle cx='117' cy='40.5' r='4.2' fill='%234fe39a' opacity='.24'/%3E%3Ccircle cx='117' cy='40.5' r='1.9' fill='%234fe39a'/%3E%3Ccircle cx='115.1' cy='31.5' r='4.2' fill='%23ffc447' opacity='.24'/%3E%3Ccircle cx='115.1' cy='31.5' r='1.9' fill='%23ffc447'/%3E%3Ccircle cx='73' cy='46' r='7.6' fill='%23ffc65a' opacity='.17'/%3E%3Crect x='70.5' y='42' width='5' height='8' rx='1.3' fill='%23ffc65a' stroke='%23ffe6a6' stroke-width='1'/%3E%3Cpath d='M73 42V50M70.5 46H75.5' stroke='%23c47a1c' stroke-width='.6' opacity='.7'/%3E%3Ccircle cx='26.3' cy='47.5' r='4.2' fill='%23ff5a64' opacity='.24'/%3E%3Ccircle cx='26.3' cy='47.5' r='1.9' fill='%23ff5a64'/%3E%3Ccircle cx='35.3' cy='47.5' r='4.2' fill='%23fff1c2' opacity='.24'/%3E%3Ccircle cx='35.3' cy='47.5' r='1.9' fill='%23fff1c2'/%3E%3Ccircle cx='33.5' cy='40' r='4.2' fill='%235aa8ff' opacity='.24'/%3E%3Ccircle cx='33.5' cy='40' r='1.9' fill='%235aa8ff'/%3E%3Ccircle cx='35.2' cy='29.2' r='4.2' fill='%234fe39a' opacity='.24'/%3E%3Ccircle cx='35.2' cy='29.2' r='1.9' fill='%234fe39a'/%3E%3Ccircle cx='418.2' cy='49.7' r='4.2' fill='%23ffc447' opacity='.24'/%3E%3Ccircle cx='418.2' cy='49.7' r='1.9' fill='%23ffc447'/%3E%3Ccircle cx='415.5' cy='37.8' r='4.2' fill='%23ff5a64' opacity='.24'/%3E%3Ccircle cx='415.5' cy='37.8' r='1.9' fill='%23ff5a64'/%3E%3Ccircle cx='413.8' cy='27' r='4.2' fill='%23fff1c2' opacity='.24'/%3E%3Ccircle cx='413.8' cy='27' r='1.9' fill='%23fff1c2'/%3E%3Ccircle cx='434.9' cy='48.6' r='4.2' fill='%235aa8ff' opacity='.24'/%3E%3Ccircle cx='434.9' cy='48.6' r='1.9' fill='%235aa8ff'/%3E%3Ccircle cx='437.8' cy='40.5' r='4.2' fill='%234fe39a' opacity='.24'/%3E%3Ccircle cx='437.8' cy='40.5' r='1.9' fill='%234fe39a'/%3E%3Ccircle cx='436' cy='31.5' r='4.2' fill='%23ffc447' opacity='.24'/%3E%3Ccircle cx='436' cy='31.5' r='1.9' fill='%23ffc447'/%3E%3Ccircle cx='466.4' cy='44' r='6.6' fill='%23ffc65a' opacity='.17'/%3E%3Crect x='462.9' y='40.5' width='7' height='7' rx='1.3' fill='%23ffc65a' stroke='%23ffe6a6' stroke-width='1'/%3E%3Cpath d='M466.4 40.5V47.5M462.9 44H469.9' stroke='%23c47a1c' stroke-width='.6' opacity='.7'/%3E%3Ccircle cx='504.7' cy='48.1' r='4.2' fill='%23ff5a64' opacity='.24'/%3E%3Ccircle cx='504.7' cy='48.1' r='1.9' fill='%23ff5a64'/%3E%3Ccircle cx='512.9' cy='48.1' r='4.2' fill='%23fff1c2' opacity='.24'/%3E%3Ccircle cx='512.9' cy='48.1' r='1.9' fill='%23fff1c2'/%3E%3Ccircle cx='511.3' cy='41.1' r='4.2' fill='%235aa8ff' opacity='.24'/%3E%3Ccircle cx='511.3' cy='41.1' r='1.9' fill='%235aa8ff'/%3E%3Ccircle cx='513.1' cy='31.2' r='4.2' fill='%234fe39a' opacity='.24'/%3E%3Ccircle cx='513.1' cy='31.2' r='1.9' fill='%234fe39a'/%3E%3Ccircle cx='550.2' cy='34.5' r='6.6' fill='%23ffc65a' opacity='.17'/%3E%3Crect x='546.7' y='31' width='7' height='7' rx='1.3' fill='%23ffc65a' stroke='%23ffe6a6' stroke-width='1'/%3E%3Cpath d='M550.2 31V38M546.7 34.5H553.7' stroke='%23c47a1c' stroke-width='.6' opacity='.7'/%3E%3Ccircle cx='585.2' cy='49.4' r='4.2' fill='%23ffc447' opacity='.24'/%3E%3Ccircle cx='585.2' cy='49.4' r='1.9' fill='%23ffc447'/%3E%3Ccircle cx='582.5' cy='36.9' r='4.2' fill='%23ff5a64' opacity='.24'/%3E%3Ccircle cx='582.5' cy='36.9' r='1.9' fill='%23ff5a64'/%3E%3Ccircle cx='580.8' cy='25.5' r='4.2' fill='%23fff1c2' opacity='.24'/%3E%3Ccircle cx='580.8' cy='25.5' r='1.9' fill='%23fff1c2'/%3E%3Ccircle cx='617' cy='46.6' r='6.6' fill='%23ffc65a' opacity='.17'/%3E%3Crect x='613.5' y='43.1' width='7' height='7' rx='1.3' fill='%23ffc65a' stroke='%23ffe6a6' stroke-width='1'/%3E%3Cpath d='M617 43.1V50.1M613.5 46.6H620.5' stroke='%23c47a1c' stroke-width='.6' opacity='.7'/%3E%3C/svg%3E"); animation-duration: 4.9s; animation-delay: -1.7s; }
        /* Sobre el logo: el brillo de la estrella del árbol y un halo sobre su luna (las posiciones son % del dibujo) */
        .z18-evt-flare { position: absolute; left: 19.6%; top: 15.8%; width: 2.6rem; height: 2.6rem; margin: -1.3rem 0 0 -1.3rem;
                         background: radial-gradient(circle, #fff 0 8%, rgb(var(--tm-a, 255 196 92) / .55) 9% 24%, transparent 58%),
                                     linear-gradient(90deg, transparent, #fff 50%, transparent) center / 100% 9% no-repeat,
                                     linear-gradient(0deg, transparent, #fff 50%, transparent) center / 9% 100% no-repeat;
                         animation: z18-evt-brilla 3.2s cubic-bezier(.45, 0, .55, 1) infinite alternate; }
        @keyframes z18-evt-brilla { from { opacity: .4; transform: scale(.7) rotate(0deg); } to { opacity: 1; transform: scale(1.15) rotate(18deg); } }
        .z18-evt-luna { position: absolute; left: 81.3%; top: 24.7%; width: 33%; height: 33%; margin: -16.5% 0 0 -16.5%; border-radius: 50%;
                        background: radial-gradient(circle, rgb(255 246 205 / .55) 0 14%, rgb(255 240 185 / .2) 32%, transparent 62%); animation: z18-evt-halo 5.5s cubic-bezier(.45, 0, .55, 1) infinite alternate; }
        @keyframes z18-evt-halo { from { opacity: .45; transform: scale(.85); } to { opacity: 1; transform: scale(1.12); } }
        /* Fuegos artificiales: la estela del cohete sube hasta el punto del estallido (a los ~30 % del ciclo) y ahí se abre: cada chispa es una sombra de la mota del centro (la arma el JS) */
        .z18-evt-estela { position: absolute; left: calc(50% + var(--dx)); top: var(--y); width: .14rem; height: 4.5rem; margin-left: -.07rem; border-radius: .1rem; opacity: 0;
                          background: linear-gradient(to top, transparent, rgb(var(--k))); animation: z18-evt-sube var(--t) cubic-bezier(.3, .55, .45, 1) infinite; animation-delay: var(--w); }
        .z18-evt-fw { position: absolute; left: calc(50% + var(--dx)); top: var(--y); width: .3rem; height: .3rem; margin: -.15rem 0 0 -.15rem; border-radius: 50%; background: rgb(var(--k)); opacity: 0; transform: scale(.06);
                      filter: ${SOMBRA}(0 0 .35rem rgb(var(--k) / .95)); animation: z18-evt-estalla var(--t) linear infinite; animation-delay: var(--w); }
        .z18-evt-fw-sauce { animation-name: z18-evt-sauce; }
        /* Los rayos del estallido (peonia y anillo): una corona de rayitos finos que sale del centro; las chispas de las sombras quedan más afuera y siguen cayendo */
        .z18-evt-fw-peonia::before, .z18-evt-fw-anillo::before { content: ""; position: absolute; left: 50%; top: 50%; width: calc(var(--R) * 2); height: calc(var(--R) * 2); margin: calc(var(--R) * -1) 0 0 calc(var(--R) * -1);
                      border-radius: 50%; background: repeating-conic-gradient(rgb(var(--k)) 0 2.2deg, transparent 2.2deg 13deg);
                      -webkit-mask-image: radial-gradient(circle closest-side, transparent 34%, #000 44%, #000 74%, transparent 100%); mask-image: radial-gradient(circle closest-side, transparent 34%, #000 44%, #000 74%, transparent 100%); }
        @keyframes z18-evt-sube { 0% { opacity: 0; transform: translateY(5.5rem); } 3% { opacity: .95; } 29% { opacity: .95; transform: translateY(0); } 32%, 100% { opacity: 0; transform: translateY(-.3rem); } }
        @keyframes z18-evt-estalla {
          0%, 29% { opacity: 0; transform: translateY(0) scale(.06); }
          30% { opacity: 1; transform: translateY(0) scale(.06); animation-timing-function: cubic-bezier(.1, .75, .25, 1); }
          52% { opacity: 1; transform: translateY(0) scale(1); animation-timing-function: cubic-bezier(.3, 0, .7, 1); }
          80%, 100% { opacity: 0; transform: translateY(1rem) scale(1.04); }
        }
        @keyframes z18-evt-sauce {
          0%, 29% { opacity: 0; transform: translateY(0) scale(.06); }
          30% { opacity: 1; transform: translateY(0) scale(.06); animation-timing-function: cubic-bezier(.1, .75, .25, 1); }
          46% { opacity: 1; transform: translateY(0) scale(1); animation-timing-function: cubic-bezier(.3, 0, .7, 1); }
          92%, 100% { opacity: 0; transform: translateY(2.3rem) scale(1.02); }
        }
        /* Los de «lejos» (pantallas anchas) y los «extra» (la función de medianoche) se muestran solo cuando corresponde */
        .z18-evt-lejos, .z18-evt-muylejos, .z18-evt-extra { display: none; }
        @media (min-width: 640px) { .z18-evt-lejos { display: block; } }
        @media (min-width: 1024px) { .z18-evt-muylejos { display: block; } }
        .z18-evt-brindis .z18-evt-extra { display: block; }
        .z18-evt-brindis .z18-evt-fw, .z18-evt-brindis .z18-evt-estela { animation-duration: calc(var(--t) * .72); }
        @media (prefers-reduced-motion: reduce) {
          .z18-evt-fw { animation: none; opacity: .6; transform: scale(.9); } .z18-evt-estela { display: none; } .z18-evt-estr, .z18-evt-luciernaga { animation: none; opacity: .7; transform: none; }
          .z18-evt-vent, .z18-evt-flare, .z18-evt-luna { animation: none; }
        }
      `,
      js(ctx) {
        reiniciarAzar();
        const anio = new Date(Date.now() - 3 * 3600e3).getUTCFullYear();             // la cuenta va hasta las 00:00 del 25 de diciembre de ESTE año (hora de Montevideo)
        const A = 'var(--tm-a, 255 196 92)', B = 'var(--tm-b, 255 92 104)', C = 'var(--tm-c, 120 220 160)', W = 'var(--tm-estr, 255 255 255)';
        const estallido = (tipo, R) => {                // la lista de sombras de un estallido: chispas en anillos alrededor del centro (cada una, un punto de luz)
          const pts = [];
          const anillo = (n, r, giro, caida) => { for (let i = 0; i < n; i++) { const a = giro + i * 6.2832 / n; pts.push([r * Math.cos(a), r * Math.sin(a) + (caida || 0) * r * (1 + Math.sin(a)) / 2]); } };
          if (tipo === 'peonia') { anillo(16, R, 0); anillo(10, R * .62, .31); anillo(6, R * .3, 0); }
          else if (tipo === 'anillo') { anillo(24, R, 0); anillo(14, R * .74, .22); }
          else if (tipo === 'sauce') { anillo(18, R, 0, .35); anillo(12, R * .66, .26, .22); }
          else { for (let j = 0; j < 8; j++) for (let q = 1; q <= 3; q++) pts.push([R * q / 3 * Math.cos(j * .7854), R * q / 3 * Math.sin(j * .7854)]); }       // palmera: ocho brazos con tres chispas
          return pts.map(p => p[0].toFixed(2) + 'rem ' + p[1].toFixed(2) + 'rem 0 0 rgb(var(--k))').join(',');
        };
        // cada fuego: [separación del centro (rem), altura del estallido (rem), radio (rem), duración del ciclo (s), demora (s), color, forma]
        const fuego = ([dx, y, R, t, w, k, tipo], clase) => {
          const base = estilo(['--dx', dx + 'rem'], ['--y', y + 'rem'], ['--R', R + 'rem'], ['--t', t + 's'], ['--w', w + 's'], ['--k', k]);
          return '<i class="z18-evt-estela ' + clase + '" style="' + base + '"></i><i class="z18-evt-fw z18-evt-fw-' + tipo + ' ' + clase + '" style="' + base + ';box-shadow:' + estallido(tipo, R) + '"></i>';
        };
        // cada fuego: [separación del centro (rem), altura del estallido (rem), radio (rem), duración del ciclo (s), demora (s), color, forma]; ninguno cae detrás del logo (|dx| ≥ 5,5 rem)
        const CERCA = [[-8.6, 4.6, 3.3, 4, -.6, A, 'peonia'], [8.8, 6.4, 3.5, 4.6, -2.2, B, 'peonia'], [-7.2, 8.6, 2.5, 4.2, -1.5, C, 'anillo']];
        const LEJOS = [[-14.5, 4.2, 3.4, 4.3, -1.2, A, 'sauce'], [15.8, 7.4, 3.4, 4.9, -3.1, C, 'peonia'], [-19.5, 8.2, 3.6, 4.6, -2.3, B, 'peonia'], [21, 3.6, 3, 4.1, -.9, A, 'anillo']];
        const MUYLEJOS = [[-26, 5.2, 3.4, 5, -4.1, C, 'palmera'], [27, 8.6, 3.6, 4.8, -.2, B, 'peonia']];
        const EXTRA = [[-6.6, 5.4, 3.6, 3.3, -.5, A, 'peonia'], [6.9, 4.3, 3.4, 3.6, -1.9, B, 'anillo'], [-10.5, 7.4, 3.2, 3.1, -1.1, C, 'sauce'], [11, 8.4, 3.2, 3.8, -2.7, A, 'peonia'],
                       [-14, 4.5, 3.2, 3.4, -2.2, B, 'anillo'], [14.6, 6.2, 3.2, 3.5, -1.4, C, 'peonia']];
        let estr = '';
        for (let i = 0; i < 24; i++) estr += '<i class="z18-evt-estr" style="' + estilo(['--x', (azar() * 100).toFixed(1) + '%'], ['--y', (1.4 + azar() * 8.4).toFixed(1) + 'rem'], ['--s', (.09 + azar() * .1).toFixed(2) + 'rem'], ['--t', (1.6 + azar() * 2.6).toFixed(1) + 's'], ['--w', '-' + (azar() * 4).toFixed(1) + 's'], ['--k', [W, A, C][i % 3]]) + '"></i>';
        let luc = '';
        for (let i = 0; i < 11; i++) luc += '<i class="z18-evt-luciernaga" style="' + estilo(['--x', (4 + azar() * 92).toFixed(1) + '%'], ['--y', (4.5 + azar() * 5.5).toFixed(1) + 'rem'], ['--s', (.3 + azar() * .22).toFixed(2) + 'rem'], ['--t', (7 + azar() * 5).toFixed(1) + 's'],
          ['--w', '-' + (azar() * 9).toFixed(1) + 's'], ['--dx', ((azar() - .5) * 5).toFixed(1) + 'rem'], ['--dy', ((azar() - .5) * 3.2).toFixed(1) + 'rem'], ['--k', i % 4 === 3 ? C : 'var(--tm-luciernaga, 255 236 140)']) + '"></i>';
        const aldea = '<div class="z18-evt-aldea"><i class="z18-evt-casas"></i><i class="z18-evt-vent"></i><i class="z18-evt-vent z18-evt-vent-b"></i></div>';
        // sobre el logo (x, y en % del dibujo; tamaño rem; ciclo s; demora s): el pompón del gorro, las dos estrellitas doradas, las bolas de Navidad, el queso y el copo del adorno
        const SOBRE = '<i class="z18-evt-luna"></i><i class="z18-evt-flare"></i>'
          + [[72, 33, 1.1, 5.3, -.4], [26, 10.5, 1, 6.1, -2.8], [73.6, 10.5, 1, 5.2, -4.1], [4.8, 23.7, 1.1, 4.7, -1.6], [91.8, 16.3, 1.2, 5.7, -3.9], [8.9, 85.9, 1.1, 6.4, -.9], [94, 87.9, 1, 5.1, -4.4], [47, 38, .9, 6.8, -5.1], [89.8, 72.3, 1, 4.9, -3.3]]
            .map(d => destello(...d)).join('');
        return armarCapa(ctx, 'nochebuena', '<div class="z18-evt-cielo"></div>' + zona(estr + luc + CERCA.map(f => fuego(f, '')).join('') + LEJOS.map(f => fuego(f, 'z18-evt-lejos')).join('') + MUYLEJOS.map(f => fuego(f, 'z18-evt-muylejos')).join('')
          + EXTRA.map(f => fuego(f, 'z18-evt-extra')).join('') + aldea, false) + luces(), { cuenta: { hasta: [anio, 12, 25], antes: '🌙 Faltan', ya: '🎄 ¡Feliz Navidad!' }, sobre: SOBRE, pop: [A, B, C, W] });
      }
    },

    /* ── Navidad 🎅 · versión nueva (ver CALENDARIO) ──
       El viernes 25 y el sábado 26 de diciembre: la mañana de Navidad. Del 26 de noviembre al 23 de diciembre sigue la Navidad de siempre (entrada «navidad», sin tocar) y el 24 va Nochebuena.
       Resplandor cálido con rayos de luz que giran despacio detrás del logo, nieve en tres planos (cerca y desenfocada, a media distancia, lejos), motas de oro que suben, guirnalda de pino con focos
       que titilan por turnos, y en el pie de la cabecera un paisaje de lomas nevadas con abetos de luces, regalos, bastones de caramelo y dos farolas. Sobre el logo: los focos del aro se encienden
       en tanda (una ola de luz que le da la vuelta por arriba), la estrella del árbol brilla y hay destellos en los moños, las bolas y los copos de la cinta. Arriba a la derecha, una cuenta regresiva
       hasta las 00:00 del 1° de enero. De vez en cuando pasa Papá Noel en su moto de reparto con una caja «Z18» (ver «santaMoto», más abajo). Paleta y emojis en styles.css, sección «EVENTO · NAVIDAD NUEVA». */
    navidadnueva: {
      nombre: 'Navidad',
      emoji: '🎅',                                    // lo muestra el interruptor de «Mi cuenta»: «🎅 Tema de Navidad»
      sello: '🎅 Felices Fiestas',                    // el texto de la etiqueta inclinada de la cabecera (cambialo acá)
      logo: 'logo-navidadnueva.webp',                 // el logo del evento: en la RAÍZ del repositorio, junto a logo.webp (si el archivo falta, quedan los logos de siempre)
      logoEn: LOGOS_EN,
      voces: 96,                                      // tope de voces de sonido a la vez (de fábrica 44): este tema suena más (celesta + «Jingle Bells» + cascabeles + motor), así que se le da más margen
      css: CSS_CAPA + `
        /* Resplandor: oro cálido detrás del logo, rojo a la izquierda y verde a la derecha; se apaga hacia abajo */
        .z18-evt-cielo { height: 17rem; background: radial-gradient(ellipse 58% 62% at 50% 36%, rgb(var(--tm-a, 255 200 85) / .2), transparent 70%), radial-gradient(ellipse 40% 60% at 4% 30%, rgb(var(--tm-b, 240 72 84) / .17), transparent 72%),
                                                   radial-gradient(ellipse 40% 60% at 96% 38%, rgb(var(--tm-c, 74 205 126) / .14), transparent 72%);
                         -webkit-mask-image: linear-gradient(#000 62%, transparent); mask-image: linear-gradient(#000 62%, transparent); }
        .z18-evt-luz-a { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 24' width='96' height='24'%3E%3Cpath d='M0 3Q12 13 24 3Q36 13 48 3Q60 13 72 3Q84 13 96 3' fill='none' stroke='%230c3f20' stroke-width='5.2' stroke-linecap='round'/%3E%3Cpath d='M2.9 5.7l-2.9 3M2.9 5.7l1.7 3.8M6.5 7.5l-2.2 3.6M6.5 7.5l2.5 3.4M10.1 8.5l-2.9 3M10.1 8.5l1.7 3.8M13.9 8.5l-2.2 3.6M13.9 8.5l2.5 3.4M17.5 7.5l-2.9 3M17.5 7.5l1.7 3.8M21.1 5.7l-2.2 3.6M21.1 5.7l2.5 3.4M26.9 5.7l-2.9 3M26.9 5.7l1.7 3.8M30.5 7.5l-2.2 3.6M30.5 7.5l2.5 3.4M34.1 8.5l-2.9 3M34.1 8.5l1.7 3.8M37.9 8.5l-2.2 3.6M37.9 8.5l2.5 3.4M41.5 7.5l-2.9 3M41.5 7.5l1.7 3.8M45.1 5.7l-2.2 3.6M45.1 5.7l2.5 3.4M50.9 5.7l-2.9 3M50.9 5.7l1.7 3.8M54.5 7.5l-2.2 3.6M54.5 7.5l2.5 3.4M58.1 8.5l-2.9 3M58.1 8.5l1.7 3.8M61.9 8.5l-2.2 3.6M61.9 8.5l2.5 3.4M65.5 7.5l-2.9 3M65.5 7.5l1.7 3.8M69.1 5.7l-2.2 3.6M69.1 5.7l2.5 3.4M74.9 5.7l-2.9 3M74.9 5.7l1.7 3.8M78.5 7.5l-2.2 3.6M78.5 7.5l2.5 3.4M82.1 8.5l-2.9 3M82.1 8.5l1.7 3.8M85.9 8.5l-2.2 3.6M85.9 8.5l2.5 3.4M89.5 7.5l-2.9 3M89.5 7.5l1.7 3.8M93.1 5.7l-2.2 3.6M93.1 5.7l2.5 3.4' fill='none' stroke='%231b6b39' stroke-width='1.25' stroke-linecap='round'/%3E%3Cpath d='M0 3Q12 13 24 3Q36 13 48 3Q60 13 72 3Q84 13 96 3' fill='none' stroke='%232f9a57' stroke-width='3.1' stroke-linecap='round'/%3E%3Cpath d='M0 2.2Q12 12.2 24 2.2Q36 12.2 48 2.2Q60 12.2 72 2.2Q84 12.2 96 2.2' fill='none' stroke='%238ee0a8' stroke-width='.8' stroke-dasharray='1.6 3.2' opacity='.9'/%3E%3Cpath d='M0 3.4L-5.6 .4L-5 6.4Z M0 3.4L5.6 .4L5 6.4Z' fill='%23d62839' stroke='%238f1222' stroke-width='.5'/%3E%3Ccircle cx='0' cy='3.4' r='1.7' fill='%23f2c14e' stroke='%23a8760e' stroke-width='.4'/%3E%3Cpath d='M48 3.4L42.4 .4L43 6.4Z M48 3.4L53.6 .4L53 6.4Z' fill='%23d62839' stroke='%238f1222' stroke-width='.5'/%3E%3Ccircle cx='48' cy='3.4' r='1.7' fill='%23f2c14e' stroke='%23a8760e' stroke-width='.4'/%3E%3Cpath d='M96 3.4L90.4 .4L91 6.4Z M96 3.4L101.6 .4L101 6.4Z' fill='%23d62839' stroke='%238f1222' stroke-width='.5'/%3E%3Ccircle cx='96' cy='3.4' r='1.7' fill='%23f2c14e' stroke='%23a8760e' stroke-width='.4'/%3E%3Ccircle cx='24' cy='3.6' r='2' fill='%23f2c14e' stroke='%23a8760e' stroke-width='.45'/%3E%3Ccircle cx='23.4' cy='3' r='.6' fill='%23fff' opacity='.9'/%3E%3Ccircle cx='72' cy='3.6' r='2' fill='%23f2c14e' stroke='%23a8760e' stroke-width='.45'/%3E%3Ccircle cx='71.4' cy='3' r='.6' fill='%23fff' opacity='.9'/%3E%3Ccircle cx='12' cy='15' r='8.4' fill='%23ff4d5a' opacity='.3'/%3E%3Crect x='10.6' y='8.6' width='2.8' height='3.6' rx='.7' fill='%236b5a2c'/%3E%3Cellipse cx='12' cy='15' rx='3.1' ry='3.9' fill='%23ff4d5a'/%3E%3Ccircle cx='11' cy='13.7' r='1' fill='%23fff' opacity='.8'/%3E%3Ccircle cx='60' cy='15' r='8.4' fill='%233ddc84' opacity='.3'/%3E%3Crect x='58.6' y='8.6' width='2.8' height='3.6' rx='.7' fill='%236b5a2c'/%3E%3Cellipse cx='60' cy='15' rx='3.1' ry='3.9' fill='%233ddc84'/%3E%3Ccircle cx='59' cy='13.7' r='1' fill='%23fff' opacity='.8'/%3E%3C/svg%3E"); }
        .z18-evt-luz-b { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 24' width='96' height='24'%3E%3Cpath d='M0 3Q12 13 24 3Q36 13 48 3Q60 13 72 3Q84 13 96 3' fill='none' stroke='%230c3f20' stroke-width='5.2' stroke-linecap='round'/%3E%3Cpath d='M2.9 5.7l-2.9 3M2.9 5.7l1.7 3.8M6.5 7.5l-2.2 3.6M6.5 7.5l2.5 3.4M10.1 8.5l-2.9 3M10.1 8.5l1.7 3.8M13.9 8.5l-2.2 3.6M13.9 8.5l2.5 3.4M17.5 7.5l-2.9 3M17.5 7.5l1.7 3.8M21.1 5.7l-2.2 3.6M21.1 5.7l2.5 3.4M26.9 5.7l-2.9 3M26.9 5.7l1.7 3.8M30.5 7.5l-2.2 3.6M30.5 7.5l2.5 3.4M34.1 8.5l-2.9 3M34.1 8.5l1.7 3.8M37.9 8.5l-2.2 3.6M37.9 8.5l2.5 3.4M41.5 7.5l-2.9 3M41.5 7.5l1.7 3.8M45.1 5.7l-2.2 3.6M45.1 5.7l2.5 3.4M50.9 5.7l-2.9 3M50.9 5.7l1.7 3.8M54.5 7.5l-2.2 3.6M54.5 7.5l2.5 3.4M58.1 8.5l-2.9 3M58.1 8.5l1.7 3.8M61.9 8.5l-2.2 3.6M61.9 8.5l2.5 3.4M65.5 7.5l-2.9 3M65.5 7.5l1.7 3.8M69.1 5.7l-2.2 3.6M69.1 5.7l2.5 3.4M74.9 5.7l-2.9 3M74.9 5.7l1.7 3.8M78.5 7.5l-2.2 3.6M78.5 7.5l2.5 3.4M82.1 8.5l-2.9 3M82.1 8.5l1.7 3.8M85.9 8.5l-2.2 3.6M85.9 8.5l2.5 3.4M89.5 7.5l-2.9 3M89.5 7.5l1.7 3.8M93.1 5.7l-2.2 3.6M93.1 5.7l2.5 3.4' fill='none' stroke='%231b6b39' stroke-width='1.25' stroke-linecap='round'/%3E%3Cpath d='M0 3Q12 13 24 3Q36 13 48 3Q60 13 72 3Q84 13 96 3' fill='none' stroke='%232f9a57' stroke-width='3.1' stroke-linecap='round'/%3E%3Cpath d='M0 2.2Q12 12.2 24 2.2Q36 12.2 48 2.2Q60 12.2 72 2.2Q84 12.2 96 2.2' fill='none' stroke='%238ee0a8' stroke-width='.8' stroke-dasharray='1.6 3.2' opacity='.9'/%3E%3Cpath d='M0 3.4L-5.6 .4L-5 6.4Z M0 3.4L5.6 .4L5 6.4Z' fill='%23d62839' stroke='%238f1222' stroke-width='.5'/%3E%3Ccircle cx='0' cy='3.4' r='1.7' fill='%23f2c14e' stroke='%23a8760e' stroke-width='.4'/%3E%3Cpath d='M48 3.4L42.4 .4L43 6.4Z M48 3.4L53.6 .4L53 6.4Z' fill='%23d62839' stroke='%238f1222' stroke-width='.5'/%3E%3Ccircle cx='48' cy='3.4' r='1.7' fill='%23f2c14e' stroke='%23a8760e' stroke-width='.4'/%3E%3Cpath d='M96 3.4L90.4 .4L91 6.4Z M96 3.4L101.6 .4L101 6.4Z' fill='%23d62839' stroke='%238f1222' stroke-width='.5'/%3E%3Ccircle cx='96' cy='3.4' r='1.7' fill='%23f2c14e' stroke='%23a8760e' stroke-width='.4'/%3E%3Ccircle cx='24' cy='3.6' r='2' fill='%23f2c14e' stroke='%23a8760e' stroke-width='.45'/%3E%3Ccircle cx='23.4' cy='3' r='.6' fill='%23fff' opacity='.9'/%3E%3Ccircle cx='72' cy='3.6' r='2' fill='%23f2c14e' stroke='%23a8760e' stroke-width='.45'/%3E%3Ccircle cx='71.4' cy='3' r='.6' fill='%23fff' opacity='.9'/%3E%3Ccircle cx='36' cy='15' r='8.4' fill='%23ffc845' opacity='.3'/%3E%3Crect x='34.6' y='8.6' width='2.8' height='3.6' rx='.7' fill='%236b5a2c'/%3E%3Cellipse cx='36' cy='15' rx='3.1' ry='3.9' fill='%23ffc845'/%3E%3Ccircle cx='35' cy='13.7' r='1' fill='%23fff' opacity='.8'/%3E%3Ccircle cx='84' cy='15' r='8.4' fill='%236fb6ff' opacity='.3'/%3E%3Crect x='82.6' y='8.6' width='2.8' height='3.6' rx='.7' fill='%236b5a2c'/%3E%3Cellipse cx='84' cy='15' rx='3.1' ry='3.9' fill='%236fb6ff'/%3E%3Ccircle cx='83' cy='13.7' r='1' fill='%23fff' opacity='.8'/%3E%3C/svg%3E"); }
        /* Rayos de luz: un abanico dorado muy suave que gira despacio detrás del logo */
        .z18-evt-rayos { position: absolute; left: 50%; top: calc(2.5rem + var(--logo) / 2); width: 46rem; height: 46rem; margin: -23rem 0 0 -23rem; border-radius: 50%;
                         background: repeating-conic-gradient(from 0deg, rgb(var(--tm-a, 255 200 85) / .14) 0 4deg, transparent 4deg 15deg);
                         -webkit-mask-image: radial-gradient(circle, #000 0, transparent 60%); mask-image: radial-gradient(circle, #000 0, transparent 60%); animation: z18-evt-rota 110s linear infinite; }
        @keyframes z18-evt-rota { to { transform: rotate(360deg); } }
        /* Nieve en tres planos: grandes y desenfocadas (cerca), medianas y chicas (lejos); cada copo baja ondulando y se apaga antes de llegar al fondo */
        .z18-evt-nv { position: absolute; left: var(--x); top: -1rem; width: var(--s); height: var(--s); border-radius: 50%; opacity: 0; --caida: calc(var(--logo) + 2.8rem);
                      background: rgb(var(--tm-nieve, 255 255 255) / var(--o, .9)); filter: blur(var(--b, 0px)); animation: z18-evt-cae var(--t) linear infinite; animation-delay: var(--w); }
        @keyframes z18-evt-cae {
          0% { opacity: 0; transform: translate(0, 0); }
          8% { opacity: 1; }
          30% { transform: translate(calc(var(--dx) * .8), calc(var(--caida) * .3)); }
          62% { transform: translate(calc(var(--dx) * -.5), calc(var(--caida) * .62)); }
          90% { opacity: 1; }
          100% { opacity: 0; transform: translate(calc(var(--dx) * .5), var(--caida)); }
        }
        /* El paisaje del pie: lomas nevadas, abetos, regalos, bastones y farolas (un dibujo de colores, no una silueta). Dos capas de luces y dos de destellos titilan por turnos */
        .z18-evt-escena { position: absolute; left: 0; right: 0; bottom: 0; height: 4rem; -webkit-mask-image: linear-gradient(#000 81%, transparent); mask-image: linear-gradient(#000 81%, transparent); }   /* la nieve del suelo se funde con la página (los pies de abetos y regalos quedan enteros: están al 81 % del alto) */
        @media (min-width: 640px) { .z18-evt-escena { height: 5rem; } }
        .z18-evt-pais, .z18-evt-esl, .z18-evt-bri { position: absolute; inset: 0; background-repeat: repeat-x; background-position: 50% 100%; background-size: auto 100%; }
        .z18-evt-pais { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 80' width='640' height='80'%3E%3Cpath d='M0 56Q70 38 150 52T300 50T450 53T640 56V80H0Z' fill='%23e9f2fc' stroke='%23c3d6ec' stroke-width='.9'/%3E%3Cpath d='M0 62Q90 52 190 61T400 60T640 62V80H0Z' fill='%23ffffff' stroke='%23bcd1e8' stroke-width='1'/%3E%3Cpath d='M0 70Q120 65 260 70T520 69T640 70' fill='none' stroke='%23dbe9f7' stroke-width='1.6'/%3E%3Crect x='17.8' y='58' width='4.4' height='8' fill='%235b3a1e'/%3E%3Cpath d='M7 61Q14.8 50.9 20 42.6Q25.2 50.9 33 61Q20 62.8 7 61Z' fill='%23175f33'/%3E%3Cpath d='M20 42.6Q25.2 50.9 33 61Q27.8 62.1 20 61Z' fill='%2322823f'/%3E%3Cpath d='M20 42Q14.9 50.7 10.6 53.5Q14.9 56.1 18.1 54.1Q21.4 56.5 24.7 53.9Q27.5 55.3 29.4 53.5Q25.1 50.7 20 42Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M10.5 50.2Q16.2 40.1 20 31.8Q23.8 40.1 29.5 50.2Q20 52 10.5 50.2Z' fill='%23175f33'/%3E%3Cpath d='M20 31.8Q23.8 40.1 29.5 50.2Q25.7 51.3 20 50.2Z' fill='%2322823f'/%3E%3Cpath d='M20 31.2Q16.2 39.9 13.2 42.7Q16.2 45.3 18.6 43.3Q21 45.7 23.4 43.1Q25.5 44.5 26.8 42.7Q23.8 39.9 20 31.2Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M14 39.4Q17.6 28.4 20 19.4Q22.4 28.4 26 39.4Q20 41.4 14 39.4Z' fill='%23175f33'/%3E%3Cpath d='M20 19.4Q22.4 28.4 26 39.4Q23.6 40.6 20 39.4Z' fill='%2322823f'/%3E%3Cpath d='M20 18.8Q17.6 28.2 15.7 31.2Q17.6 33.8 19.1 31.8Q20.6 34.2 22.2 31.6Q23.4 33 24.3 31.2Q22.4 28.2 20 18.8Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M20 13.4L21.6 17L25.4 17.2L22.4 19.8L23.4 23.4L20 21.2L16.6 23.4L17.6 19.8L14.6 17.2L18.4 17Z' fill='%23f6c945' stroke='%23a8760e' stroke-width='.5' stroke-linejoin='round'/%3E%3Crect x='45.5' y='54' width='13' height='11' rx='1' fill='%23d62839' stroke='rgba(0,0,0,.28)' stroke-width='.6'/%3E%3Crect x='50.5' y='54' width='3' height='11' fill='%23f6c945'/%3E%3Crect x='45.5' y='58.2' width='13' height='2.8' fill='%23f6c945'/%3E%3Cpath d='M52 54Q46.4 48 47.6 53Z M52 54Q57.6 48 56.4 53Z' fill='%23f6c945' stroke='rgba(0,0,0,.25)' stroke-width='.5'/%3E%3Ccircle cx='52' cy='53.4' r='1.6' fill='%23f6c945' stroke='rgba(0,0,0,.25)' stroke-width='.5'/%3E%3Crect x='75.8' y='58' width='4.4' height='8' fill='%235b3a1e'/%3E%3Cpath d='M62 61Q71.6 48.6 78 38.5Q84.4 48.6 94 61Q78 63.3 62 61Z' fill='%23175f33'/%3E%3Cpath d='M78 38.5Q84.4 48.6 94 61Q87.6 62.4 78 61Z' fill='%2322823f'/%3E%3Cpath d='M78 37.9Q71.7 48.4 66.5 51.6Q71.7 54.2 75.7 52.2Q79.7 54.6 83.8 52Q87.2 53.4 89.5 51.6Q84.3 48.4 78 37.9Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M66.3 47.8Q73.3 35.4 78 25.2Q82.7 35.4 89.7 47.8Q78 50 66.3 47.8Z' fill='%23175f33'/%3E%3Cpath d='M78 25.2Q82.7 35.4 89.7 47.8Q85 49.1 78 47.8Z' fill='%2322823f'/%3E%3Cpath d='M78 24.6Q73.4 35.1 69.6 38.4Q73.4 41 76.3 39Q79.3 41.4 82.2 38.8Q84.7 40.2 86.4 38.4Q82.6 35.1 78 24.6Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M70.6 34.5Q75.1 21.1 78 10Q80.9 21.1 85.4 34.5Q78 37 70.6 34.5Z' fill='%23175f33'/%3E%3Cpath d='M78 10Q80.9 21.1 85.4 34.5Q82.4 36 78 34.5Z' fill='%2322823f'/%3E%3Cpath d='M78 9.4Q75.1 20.8 72.7 24.3Q75.1 26.9 76.9 24.9Q78.8 27.3 80.6 24.7Q82.2 26.1 83.3 24.3Q80.9 20.8 78 9.4Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M78 4L79.6 7.6L83.4 7.8L80.4 10.4L81.4 14L78 11.8L74.6 14L75.6 10.4L72.6 7.8L76.4 7.6Z' fill='%23f6c945' stroke='%23a8760e' stroke-width='.5' stroke-linejoin='round'/%3E%3Cpath d='M106 65V53Q106 47 110.4 47Q114.8 47 114.8 52' fill='none' stroke='%23fff' stroke-width='3.8' stroke-linecap='round'/%3E%3Cpath d='M106 65V53Q106 47 110.4 47Q114.8 47 114.8 52' fill='none' stroke='%23d62839' stroke-width='3.8' stroke-dasharray='2.6 2.6' stroke-linecap='butt'/%3E%3Cpath d='M106 65V53Q106 47 110.4 47Q114.8 47 114.8 52' fill='none' stroke='rgba(255,255,255,.35)' stroke-width='1' transform='translate(-.8 0)'/%3E%3Crect x='117.5' y='51' width='17' height='14' rx='1' fill='%231f9d55' stroke='rgba(0,0,0,.28)' stroke-width='.6'/%3E%3Crect x='124.5' y='51' width='3' height='14' fill='%23d62839'/%3E%3Crect x='117.5' y='56.3' width='17' height='2.8' fill='%23d62839'/%3E%3Cpath d='M126 51Q120.4 45 121.6 50Z M126 51Q131.6 45 130.4 50Z' fill='%23d62839' stroke='rgba(0,0,0,.25)' stroke-width='.5'/%3E%3Ccircle cx='126' cy='50.4' r='1.6' fill='%23d62839' stroke='rgba(0,0,0,.25)' stroke-width='.5'/%3E%3Crect x='136.5' y='56' width='11' height='9' rx='1' fill='%23f6c945' stroke='rgba(0,0,0,.28)' stroke-width='.6'/%3E%3Crect x='140.5' y='56' width='3' height='9' fill='%23d62839'/%3E%3Crect x='136.5' y='59.4' width='11' height='2.8' fill='%23d62839'/%3E%3Cpath d='M142 56Q136.4 50 137.6 55Z M142 56Q147.6 50 146.4 55Z' fill='%23d62839' stroke='rgba(0,0,0,.25)' stroke-width='.5'/%3E%3Ccircle cx='142' cy='55.4' r='1.6' fill='%23d62839' stroke='rgba(0,0,0,.25)' stroke-width='.5'/%3E%3Crect x='168.7' y='23' width='2.6' height='42' fill='%232f2326'/%3E%3Crect x='166.4' y='62' width='7.2' height='3' rx='.8' fill='%232f2326'/%3E%3Cpath d='M164.8 23L166.4 14L173.6 14L175.2 23Z' fill='%23ffd36e' stroke='%232f2326' stroke-width='1.4' stroke-linejoin='round'/%3E%3Cpath d='M164 14.4L170 9L176 14.4Z' fill='%232f2326'/%3E%3Cpath d='M165.6 8.6Q170 4 174.4 8.6Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M166.8 20.6H173.2' stroke='%23fff3c4' stroke-width='1.2' opacity='.9'/%3E%3Crect x='199.8' y='58' width='4.4' height='8' fill='%235b3a1e'/%3E%3Cpath d='M190 61Q197.2 51.6 202 44Q206.8 51.6 214 61Q202 62.7 190 61Z' fill='%23175f33'/%3E%3Cpath d='M202 44Q206.8 51.6 214 61Q209.2 62 202 61Z' fill='%2322823f'/%3E%3Cpath d='M202 43.4Q197.2 51.5 193.4 54.2Q197.2 56.8 200.3 54.8Q203.3 57.2 206.3 54.6Q208.9 56 210.6 54.2Q206.8 51.5 202 43.4Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M193.2 51Q198.5 41.6 202 34Q205.5 41.6 210.8 51Q202 52.7 193.2 51Z' fill='%23175f33'/%3E%3Cpath d='M202 34Q205.5 41.6 210.8 51Q207.3 52 202 51Z' fill='%2322823f'/%3E%3Cpath d='M202 33.4Q198.5 41.5 195.7 44.2Q198.5 46.8 200.7 44.8Q202.9 47.2 205.2 44.6Q207 46 208.3 44.2Q205.5 41.5 202 33.4Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M196.5 41Q199.8 30.8 202 22.5Q204.2 30.8 207.5 41Q202 42.9 196.5 41Z' fill='%23175f33'/%3E%3Cpath d='M202 22.5Q204.2 30.8 207.5 41Q205.3 42.1 202 41Z' fill='%2322823f'/%3E%3Cpath d='M202 21.9Q199.8 30.7 198 33.5Q199.8 36.1 201.2 34.1Q202.6 36.5 204 33.9Q205.2 35.3 206 33.5Q204.2 30.7 202 21.9Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M202 16.5L203.6 20.1L207.4 20.3L204.4 22.9L205.4 26.5L202 24.3L198.6 26.5L199.6 22.9L196.6 20.3L200.4 20.1Z' fill='%23f6c945' stroke='%23a8760e' stroke-width='.5' stroke-linejoin='round'/%3E%3Crect x='211' y='53' width='14' height='12' rx='1' fill='%233b6fd4' stroke='rgba(0,0,0,.28)' stroke-width='.6'/%3E%3Crect x='216.5' y='53' width='3' height='12' fill='%23ffffff'/%3E%3Crect x='211' y='57.6' width='14' height='2.8' fill='%23ffffff'/%3E%3Cpath d='M218 53Q212.4 47 213.6 52Z M218 53Q223.6 47 222.4 52Z' fill='%23ffffff' stroke='rgba(0,0,0,.25)' stroke-width='.5'/%3E%3Ccircle cx='218' cy='52.4' r='1.6' fill='%23ffffff' stroke='rgba(0,0,0,.25)' stroke-width='.5'/%3E%3Crect x='404.5' y='53' width='15' height='12' rx='1' fill='%238d3fc4' stroke='rgba(0,0,0,.28)' stroke-width='.6'/%3E%3Crect x='410.5' y='53' width='3' height='12' fill='%23f6c945'/%3E%3Crect x='404.5' y='57.6' width='15' height='2.8' fill='%23f6c945'/%3E%3Cpath d='M412 53Q406.4 47 407.6 52Z M412 53Q417.6 47 416.4 52Z' fill='%23f6c945' stroke='rgba(0,0,0,.25)' stroke-width='.5'/%3E%3Ccircle cx='412' cy='52.4' r='1.6' fill='%23f6c945' stroke='rgba(0,0,0,.25)' stroke-width='.5'/%3E%3Crect x='431.8' y='58' width='4.4' height='8' fill='%235b3a1e'/%3E%3Cpath d='M420 61Q428.4 49.6 434 40.3Q439.6 49.6 448 61Q434 63.1 420 61Z' fill='%23175f33'/%3E%3Cpath d='M434 40.3Q439.6 49.6 448 61Q442.4 62.2 434 61Z' fill='%2322823f'/%3E%3Cpath d='M434 39.7Q428.5 49.4 423.9 52.5Q428.5 55.1 432 53.1Q435.5 55.5 439 52.9Q442.1 54.3 444.1 52.5Q439.5 49.4 434 39.7Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M423.8 48.9Q429.9 37.5 434 28.2Q438.1 37.5 444.2 48.9Q434 50.9 423.8 48.9Z' fill='%23175f33'/%3E%3Cpath d='M434 28.2Q438.1 37.5 444.2 48.9Q440.1 50.1 434 48.9Z' fill='%2322823f'/%3E%3Cpath d='M434 27.6Q430 37.3 426.6 40.3Q430 42.9 432.5 40.9Q435.1 43.3 437.7 40.7Q439.9 42.1 441.4 40.3Q438 37.3 434 27.6Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M427.6 36.7Q431.4 24.3 434 14.2Q436.6 24.3 440.4 36.7Q434 39 427.6 36.7Z' fill='%23175f33'/%3E%3Cpath d='M434 14.2Q436.6 24.3 440.4 36.7Q437.9 38.1 434 36.7Z' fill='%2322823f'/%3E%3Cpath d='M434 13.6Q431.4 24.1 429.4 27.4Q431.4 30 433.1 28Q434.7 30.4 436.3 27.8Q437.7 29.2 438.6 27.4Q436.6 24.1 434 13.6Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M434 8.2L435.6 11.8L439.4 12L436.4 14.6L437.4 18.2L434 16L430.6 18.2L431.6 14.6L428.6 12L432.4 11.8Z' fill='%23f6c945' stroke='%23a8760e' stroke-width='.5' stroke-linejoin='round'/%3E%3Crect x='464.7' y='23' width='2.6' height='42' fill='%232f2326'/%3E%3Crect x='462.4' y='62' width='7.2' height='3' rx='.8' fill='%232f2326'/%3E%3Cpath d='M460.8 23L462.4 14L469.6 14L471.2 23Z' fill='%23ffd36e' stroke='%232f2326' stroke-width='1.4' stroke-linejoin='round'/%3E%3Cpath d='M460 14.4L466 9L472 14.4Z' fill='%232f2326'/%3E%3Cpath d='M461.6 8.6Q466 4 470.4 8.6Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M462.8 20.6H469.2' stroke='%23fff3c4' stroke-width='1.2' opacity='.9'/%3E%3Crect x='480' y='52' width='16' height='13' rx='1' fill='%23d62839' stroke='rgba(0,0,0,.28)' stroke-width='.6'/%3E%3Crect x='486.5' y='52' width='3' height='13' fill='%23f6c945'/%3E%3Crect x='480' y='56.9' width='16' height='2.8' fill='%23f6c945'/%3E%3Cpath d='M488 52Q482.4 46 483.6 51Z M488 52Q493.6 46 492.4 51Z' fill='%23f6c945' stroke='rgba(0,0,0,.25)' stroke-width='.5'/%3E%3Ccircle cx='488' cy='51.4' r='1.6' fill='%23f6c945' stroke='rgba(0,0,0,.25)' stroke-width='.5'/%3E%3Crect x='498.5' y='56' width='11' height='9' rx='1' fill='%23ffffff' stroke='rgba(0,0,0,.28)' stroke-width='.6'/%3E%3Crect x='502.5' y='56' width='3' height='9' fill='%23d62839'/%3E%3Crect x='498.5' y='59.4' width='11' height='2.8' fill='%23d62839'/%3E%3Cpath d='M504 56Q498.4 50 499.6 55Z M504 56Q509.6 50 508.4 55Z' fill='%23d62839' stroke='rgba(0,0,0,.25)' stroke-width='.5'/%3E%3Ccircle cx='504' cy='55.4' r='1.6' fill='%23d62839' stroke='rgba(0,0,0,.25)' stroke-width='.5'/%3E%3Cpath d='M520 65V52Q520 46 524.4 46Q528.8 46 528.8 51' fill='none' stroke='%23fff' stroke-width='3.8' stroke-linecap='round'/%3E%3Cpath d='M520 65V52Q520 46 524.4 46Q528.8 46 528.8 51' fill='none' stroke='%23d62839' stroke-width='3.8' stroke-dasharray='2.6 2.6' stroke-linecap='butt'/%3E%3Cpath d='M520 65V52Q520 46 524.4 46Q528.8 46 528.8 51' fill='none' stroke='rgba(255,255,255,.35)' stroke-width='1' transform='translate(-.8 0)'/%3E%3Crect x='549.8' y='58' width='4.4' height='8' fill='%235b3a1e'/%3E%3Cpath d='M535.5 61Q545.4 48.4 552 38Q558.6 48.4 568.5 61Q552 63.3 535.5 61Z' fill='%23175f33'/%3E%3Cpath d='M552 38Q558.6 48.4 568.5 61Q561.9 62.4 552 61Z' fill='%2322823f'/%3E%3Cpath d='M552 37.4Q545.5 48.1 540.1 51.4Q545.5 54 549.6 52Q553.8 54.4 557.9 51.8Q561.5 53.2 563.9 51.4Q558.5 48.1 552 37.4Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M540 47.5Q547.2 34.9 552 24.5Q556.8 34.9 564 47.5Q552 49.8 540 47.5Z' fill='%23175f33'/%3E%3Cpath d='M552 24.5Q556.8 34.9 564 47.5Q559.2 48.9 552 47.5Z' fill='%2322823f'/%3E%3Cpath d='M552 23.9Q547.2 34.6 543.3 37.9Q547.2 40.5 550.3 38.5Q553.3 40.9 556.3 38.3Q558.9 39.7 560.7 37.9Q556.8 34.6 552 23.9Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M544.4 34Q549 20.2 552 9Q555 20.2 559.6 34Q552 36.5 544.4 34Z' fill='%23175f33'/%3E%3Cpath d='M552 9Q555 20.2 559.6 34Q556.6 35.5 552 34Z' fill='%2322823f'/%3E%3Cpath d='M552 8.4Q549 20 546.5 23.5Q549 26.1 550.9 24.1Q552.8 26.5 554.7 23.9Q556.4 25.3 557.5 23.5Q555 20 552 8.4Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M552 3L553.6 6.6L557.4 6.8L554.4 9.4L555.4 13L552 10.8L548.6 13L549.6 9.4L546.6 6.8L550.4 6.6Z' fill='%23f6c945' stroke='%23a8760e' stroke-width='.5' stroke-linejoin='round'/%3E%3Crect x='575.5' y='54' width='13' height='11' rx='1' fill='%23f6c945' stroke='rgba(0,0,0,.28)' stroke-width='.6'/%3E%3Crect x='580.5' y='54' width='3' height='11' fill='%23d62839'/%3E%3Crect x='575.5' y='58.2' width='13' height='2.8' fill='%23d62839'/%3E%3Cpath d='M582 54Q576.4 48 577.6 53Z M582 54Q587.6 48 586.4 53Z' fill='%23d62839' stroke='rgba(0,0,0,.25)' stroke-width='.5'/%3E%3Ccircle cx='582' cy='53.4' r='1.6' fill='%23d62839' stroke='rgba(0,0,0,.25)' stroke-width='.5'/%3E%3Crect x='609.8' y='58' width='4.4' height='8' fill='%235b3a1e'/%3E%3Cpath d='M600 61Q607.2 51.4 612 43.5Q616.8 51.4 624 61Q612 62.7 600 61Z' fill='%23175f33'/%3E%3Cpath d='M612 43.5Q616.8 51.4 624 61Q619.2 62 612 61Z' fill='%2322823f'/%3E%3Cpath d='M612 42.9Q607.2 51.2 603.4 54Q607.2 56.6 610.3 54.6Q613.3 57 616.3 54.4Q618.9 55.8 620.6 54Q616.8 51.2 612 42.9Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M603.2 50.7Q608.5 41.1 612 33.3Q615.5 41.1 620.8 50.7Q612 52.5 603.2 50.7Z' fill='%23175f33'/%3E%3Cpath d='M612 33.3Q615.5 41.1 620.8 50.7Q617.3 51.8 612 50.7Z' fill='%2322823f'/%3E%3Cpath d='M612 32.7Q608.5 41 605.7 43.7Q608.5 46.3 610.7 44.3Q612.9 46.7 615.2 44.1Q617 45.5 618.3 43.7Q615.5 41 612 32.7Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M606.5 40.5Q609.8 30 612 21.5Q614.2 30 617.5 40.5Q612 42.4 606.5 40.5Z' fill='%23175f33'/%3E%3Cpath d='M612 21.5Q614.2 30 617.5 40.5Q615.3 41.6 612 40.5Z' fill='%2322823f'/%3E%3Cpath d='M612 20.9Q609.8 29.8 608 32.7Q609.8 35.3 611.2 33.3Q612.6 35.7 614 33.1Q615.2 34.5 616 32.7Q614.2 29.8 612 20.9Z' fill='%23fff' stroke='%23c6d9ee' stroke-width='.5'/%3E%3Cpath d='M612 15.5L613.6 19.1L617.4 19.3L614.4 21.9L615.4 25.5L612 23.3L608.6 25.5L609.6 21.9L606.6 19.3L610.4 19.1Z' fill='%23f6c945' stroke='%23a8760e' stroke-width='.5' stroke-linejoin='round'/%3E%3C/svg%3E"); }
        .z18-evt-esl { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 80' width='640' height='80'%3E%3Cdefs%3E%3CradialGradient id='h0'%3E%3Cstop offset='0' stop-color='%23fff1c2' stop-opacity='.6'/%3E%3Cstop offset='1' stop-color='%23fff1c2' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='h1'%3E%3Cstop offset='0' stop-color='%23ff5a64' stop-opacity='.6'/%3E%3Cstop offset='1' stop-color='%23ff5a64' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='h2'%3E%3Cstop offset='0' stop-color='%23ffc447' stop-opacity='.6'/%3E%3Cstop offset='1' stop-color='%23ffc447' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='h3'%3E%3Cstop offset='0' stop-color='%237cc4ff' stop-opacity='.6'/%3E%3Cstop offset='1' stop-color='%237cc4ff' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='h4'%3E%3Cstop offset='0' stop-color='%23ff8fc4' stop-opacity='.6'/%3E%3Cstop offset='1' stop-color='%23ff8fc4' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='h5'%3E%3Cstop offset='0' stop-color='%23fff1c2' stop-opacity='.6'/%3E%3Cstop offset='1' stop-color='%23fff1c2' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='hL'%3E%3Cstop offset='0' stop-color='%23ffd36e' stop-opacity='.7'/%3E%3Cstop offset='.5' stop-color='%23ffd36e' stop-opacity='.22'/%3E%3Cstop offset='1' stop-color='%23ffd36e' stop-opacity='0'/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx='14.4' cy='58.3' r='6.4' fill='url(%23h0)'/%3E%3Ccircle cx='14.4' cy='58.3' r='2' fill='%23fff1c2'/%3E%3Ccircle cx='18.7' cy='47.5' r='6.4' fill='url(%23h2)'/%3E%3Ccircle cx='18.7' cy='47.5' r='2' fill='%23ffc447'/%3E%3Ccircle cx='16.6' cy='36.4' r='6.4' fill='url(%23h4)'/%3E%3Ccircle cx='16.6' cy='36.4' r='2' fill='%23ff8fc4'/%3E%3Ccircle cx='71.5' cy='57.5' r='6.4' fill='url(%23h0)'/%3E%3Ccircle cx='71.5' cy='57.5' r='2' fill='%23fff1c2'/%3E%3Ccircle cx='76' cy='44.3' r='6.4' fill='url(%23h2)'/%3E%3Ccircle cx='76' cy='44.3' r='2' fill='%23ffc447'/%3E%3Ccircle cx='74.1' cy='30.6' r='6.4' fill='url(%23h4)'/%3E%3Ccircle cx='74.1' cy='30.6' r='2' fill='%23ff8fc4'/%3E%3Ccircle cx='170' cy='18.4' r='14' fill='url(%23hL)'/%3E%3Ccircle cx='170' cy='18.4' r='3' fill='%23fff3c4' opacity='.95'/%3E%3Ccircle cx='196.7' cy='58.6' r='6.4' fill='url(%23h0)'/%3E%3Ccircle cx='196.7' cy='58.6' r='2' fill='%23fff1c2'/%3E%3Ccircle cx='200.9' cy='48.6' r='6.4' fill='url(%23h2)'/%3E%3Ccircle cx='200.9' cy='48.6' r='2' fill='%23ffc447'/%3E%3Ccircle cx='198.7' cy='38.3' r='6.4' fill='url(%23h4)'/%3E%3Ccircle cx='198.7' cy='38.3' r='2' fill='%23ff8fc4'/%3E%3Ccircle cx='428.1' cy='57.9' r='6.4' fill='url(%23h0)'/%3E%3Ccircle cx='428.1' cy='57.9' r='2' fill='%23fff1c2'/%3E%3Ccircle cx='432.5' cy='45.7' r='6.4' fill='url(%23h2)'/%3E%3Ccircle cx='432.5' cy='45.7' r='2' fill='%23ffc447'/%3E%3Ccircle cx='430.4' cy='33.2' r='6.4' fill='url(%23h4)'/%3E%3Ccircle cx='430.4' cy='33.2' r='2' fill='%23ff8fc4'/%3E%3Ccircle cx='466' cy='18.4' r='14' fill='url(%23hL)'/%3E%3Ccircle cx='466' cy='18.4' r='3' fill='%23fff3c4' opacity='.95'/%3E%3Ccircle cx='545.4' cy='57.4' r='6.4' fill='url(%23h0)'/%3E%3Ccircle cx='545.4' cy='57.4' r='2' fill='%23fff1c2'/%3E%3Ccircle cx='549.9' cy='43.9' r='6.4' fill='url(%23h2)'/%3E%3Ccircle cx='549.9' cy='43.9' r='2' fill='%23ffc447'/%3E%3Ccircle cx='548.1' cy='30' r='6.4' fill='url(%23h4)'/%3E%3Ccircle cx='548.1' cy='30' r='2' fill='%23ff8fc4'/%3E%3Ccircle cx='606.7' cy='58.5' r='6.4' fill='url(%23h0)'/%3E%3Ccircle cx='606.7' cy='58.5' r='2' fill='%23fff1c2'/%3E%3Ccircle cx='610.9' cy='48.2' r='6.4' fill='url(%23h2)'/%3E%3Ccircle cx='610.9' cy='48.2' r='2' fill='%23ffc447'/%3E%3Ccircle cx='608.7' cy='37.7' r='6.4' fill='url(%23h4)'/%3E%3Ccircle cx='608.7' cy='37.7' r='2' fill='%23ff8fc4'/%3E%3C/svg%3E"); animation: z18-evt-parpadea 2.7s cubic-bezier(.42, 0, .58, 1) infinite alternate; }
        .z18-evt-esl-b { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 80' width='640' height='80'%3E%3Cdefs%3E%3CradialGradient id='h0'%3E%3Cstop offset='0' stop-color='%23fff1c2' stop-opacity='.6'/%3E%3Cstop offset='1' stop-color='%23fff1c2' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='h1'%3E%3Cstop offset='0' stop-color='%23ff5a64' stop-opacity='.6'/%3E%3Cstop offset='1' stop-color='%23ff5a64' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='h2'%3E%3Cstop offset='0' stop-color='%23ffc447' stop-opacity='.6'/%3E%3Cstop offset='1' stop-color='%23ffc447' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='h3'%3E%3Cstop offset='0' stop-color='%237cc4ff' stop-opacity='.6'/%3E%3Cstop offset='1' stop-color='%237cc4ff' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='h4'%3E%3Cstop offset='0' stop-color='%23ff8fc4' stop-opacity='.6'/%3E%3Cstop offset='1' stop-color='%23ff8fc4' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='h5'%3E%3Cstop offset='0' stop-color='%23fff1c2' stop-opacity='.6'/%3E%3Cstop offset='1' stop-color='%23fff1c2' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='hL'%3E%3Cstop offset='0' stop-color='%23ffd36e' stop-opacity='.7'/%3E%3Cstop offset='.5' stop-color='%23ffd36e' stop-opacity='.22'/%3E%3Cstop offset='1' stop-color='%23ffd36e' stop-opacity='0'/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx='26.5' cy='56.5' r='6.4' fill='url(%23h1)'/%3E%3Ccircle cx='26.5' cy='56.5' r='2' fill='%23ff5a64'/%3E%3Ccircle cx='21.9' cy='45.7' r='6.4' fill='url(%23h3)'/%3E%3Ccircle cx='21.9' cy='45.7' r='2' fill='%237cc4ff'/%3E%3Ccircle cx='23.8' cy='34.4' r='6.4' fill='url(%23h0)'/%3E%3Ccircle cx='23.8' cy='34.4' r='2' fill='%23fff1c2'/%3E%3Ccircle cx='85.6' cy='55.2' r='6.4' fill='url(%23h1)'/%3E%3Ccircle cx='85.6' cy='55.2' r='2' fill='%23ff5a64'/%3E%3Ccircle cx='80.8' cy='42' r='6.4' fill='url(%23h3)'/%3E%3Ccircle cx='80.8' cy='42' r='2' fill='%237cc4ff'/%3E%3Ccircle cx='82.4' cy='28.2' r='6.4' fill='url(%23h0)'/%3E%3Ccircle cx='82.4' cy='28.2' r='2' fill='%23fff1c2'/%3E%3Ccircle cx='170' cy='18.4' r='17' fill='url(%23hL)'/%3E%3Ccircle cx='170' cy='18.4' r='3' fill='%23fff3c4' opacity='.95'/%3E%3Ccircle cx='208.1' cy='56.9' r='6.4' fill='url(%23h1)'/%3E%3Ccircle cx='208.1' cy='56.9' r='2' fill='%23ff5a64'/%3E%3Ccircle cx='203.7' cy='46.9' r='6.4' fill='url(%23h3)'/%3E%3Ccircle cx='203.7' cy='46.9' r='2' fill='%237cc4ff'/%3E%3Ccircle cx='205.7' cy='36.5' r='6.4' fill='url(%23h0)'/%3E%3Ccircle cx='205.7' cy='36.5' r='2' fill='%23fff1c2'/%3E%3Ccircle cx='440.8' cy='55.8' r='6.4' fill='url(%23h1)'/%3E%3Ccircle cx='440.8' cy='55.8' r='2' fill='%23ff5a64'/%3E%3Ccircle cx='436.2' cy='43.6' r='6.4' fill='url(%23h3)'/%3E%3Ccircle cx='436.2' cy='43.6' r='2' fill='%237cc4ff'/%3E%3Ccircle cx='438' cy='31' r='6.4' fill='url(%23h0)'/%3E%3Ccircle cx='438' cy='31' r='2' fill='%23fff1c2'/%3E%3Ccircle cx='466' cy='18.4' r='17' fill='url(%23hL)'/%3E%3Ccircle cx='466' cy='18.4' r='3' fill='%23fff3c4' opacity='.95'/%3E%3Ccircle cx='559.8' cy='55.1' r='6.4' fill='url(%23h1)'/%3E%3Ccircle cx='559.8' cy='55.1' r='2' fill='%23ff5a64'/%3E%3Ccircle cx='554.9' cy='41.6' r='6.4' fill='url(%23h3)'/%3E%3Ccircle cx='554.9' cy='41.6' r='2' fill='%237cc4ff'/%3E%3Ccircle cx='556.4' cy='27.5' r='6.4' fill='url(%23h0)'/%3E%3Ccircle cx='556.4' cy='27.5' r='2' fill='%23fff1c2'/%3E%3Ccircle cx='618.1' cy='56.8' r='6.4' fill='url(%23h1)'/%3E%3Ccircle cx='618.1' cy='56.8' r='2' fill='%23ff5a64'/%3E%3Ccircle cx='613.7' cy='46.5' r='6.4' fill='url(%23h3)'/%3E%3Ccircle cx='613.7' cy='46.5' r='2' fill='%237cc4ff'/%3E%3Ccircle cx='615.7' cy='35.8' r='6.4' fill='url(%23h0)'/%3E%3Ccircle cx='615.7' cy='35.8' r='2' fill='%23fff1c2'/%3E%3C/svg%3E"); animation-duration: 3.5s; animation-delay: -1.3s; }
        .z18-evt-bri { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 80' width='640' height='80'%3E%3Cpath d='M20 12.4L20.9 16.9L25.4 17.8L20.9 18.7L20 23.2L19.1 18.7L14.6 17.8L19.1 16.9Z' fill='%23fff'/%3E%3Ccircle cx='20' cy='17.8' r='2.3' fill='%23fff7d1' opacity='.55'/%3E%3Cpath d='M78 3L78.9 7.5L83.4 8.4L78.9 9.4L78 13.8L77.1 9.4L72.6 8.4L77.1 7.5Z' fill='%23fff'/%3E%3Ccircle cx='78' cy='8.4' r='2.3' fill='%23fff7d1' opacity='.55'/%3E%3Cpath d='M142 49.6L142.7 53.3L146.4 54L142.7 54.7L142 58.4L141.3 54.7L137.6 54L141.3 53.3Z' fill='%23fff'/%3E%3Ccircle cx='142' cy='54' r='1.8' fill='%23fff7d1' opacity='.55'/%3E%3Cpath d='M218 46.6L218.7 50.3L222.4 51L218.7 51.7L218 55.4L217.3 51.7L213.6 51L217.3 50.3Z' fill='%23fff'/%3E%3Ccircle cx='218' cy='51' r='1.8' fill='%23fff7d1' opacity='.55'/%3E%3Cpath d='M434 7.2L434.9 11.7L439.4 12.6L434.9 13.5L434 18L433.1 13.5L428.6 12.6L433.1 11.7Z' fill='%23fff'/%3E%3Ccircle cx='434' cy='12.6' r='2.3' fill='%23fff7d1' opacity='.55'/%3E%3Cpath d='M504 49.6L504.7 53.3L508.4 54L504.7 54.7L504 58.4L503.3 54.7L499.6 54L503.3 53.3Z' fill='%23fff'/%3E%3Ccircle cx='504' cy='54' r='1.8' fill='%23fff7d1' opacity='.55'/%3E%3Cpath d='M582 47.6L582.7 51.3L586.4 52L582.7 52.7L582 56.4L581.3 52.7L577.6 52L581.3 51.3Z' fill='%23fff'/%3E%3Ccircle cx='582' cy='52' r='1.8' fill='%23fff7d1' opacity='.55'/%3E%3C/svg%3E"); animation: z18-evt-estrellea 4.6s cubic-bezier(.45, 0, .55, 1) infinite; }
        .z18-evt-bri-b { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 80' width='640' height='80'%3E%3Cpath d='M52 47.6L52.7 51.3L56.4 52L52.7 52.7L52 56.4L51.3 52.7L47.6 52L51.3 51.3Z' fill='%23fff'/%3E%3Ccircle cx='52' cy='52' r='1.8' fill='%23fff7d1' opacity='.55'/%3E%3Cpath d='M126 44.6L126.7 48.3L130.4 49L126.7 49.7L126 53.4L125.3 49.7L121.6 49L125.3 48.3Z' fill='%23fff'/%3E%3Ccircle cx='126' cy='49' r='1.8' fill='%23fff7d1' opacity='.55'/%3E%3Cpath d='M202 15.5L202.9 20L207.4 20.9L202.9 21.8L202 26.3L201.1 21.8L196.6 20.9L201.1 20Z' fill='%23fff'/%3E%3Ccircle cx='202' cy='20.9' r='2.3' fill='%23fff7d1' opacity='.55'/%3E%3Cpath d='M412 46.6L412.7 50.3L416.4 51L412.7 51.7L412 55.4L411.3 51.7L407.6 51L411.3 50.3Z' fill='%23fff'/%3E%3Ccircle cx='412' cy='51' r='1.8' fill='%23fff7d1' opacity='.55'/%3E%3Cpath d='M488 45.6L488.7 49.3L492.4 50L488.7 50.7L488 54.4L487.3 50.7L483.6 50L487.3 49.3Z' fill='%23fff'/%3E%3Ccircle cx='488' cy='50' r='1.8' fill='%23fff7d1' opacity='.55'/%3E%3Cpath d='M552 2L552.9 6.5L557.4 7.4L552.9 8.3L552 12.8L551.1 8.3L546.6 7.4L551.1 6.5Z' fill='%23fff'/%3E%3Ccircle cx='552' cy='7.4' r='2.3' fill='%23fff7d1' opacity='.55'/%3E%3Cpath d='M612 14.5L612.9 19L617.4 19.9L612.9 20.8L612 25.3L611.1 20.8L606.6 19.9L611.1 19Z' fill='%23fff'/%3E%3Ccircle cx='612' cy='19.9' r='2.3' fill='%23fff7d1' opacity='.55'/%3E%3C/svg%3E"); animation-duration: 5.4s; animation-delay: -2.3s; }
        @keyframes z18-evt-estrellea { 0%, 100% { opacity: .08; } 45% { opacity: 1; } 60% { opacity: .2; } }
        /* Sobre el logo: la estrella del árbol (posiciones y tamaños en % del dibujo) y los focos del aro que se encienden en tanda */
        .z18-evt-flare { position: absolute; left: 19.5%; top: 15.7%; width: 2.6rem; height: 2.6rem; margin: -1.3rem 0 0 -1.3rem;
                         background: radial-gradient(circle, #fff 0 8%, rgb(var(--tm-a, 255 200 85) / .55) 9% 24%, transparent 58%),
                                     linear-gradient(90deg, transparent, #fff 50%, transparent) center / 100% 9% no-repeat,
                                     linear-gradient(0deg, transparent, #fff 50%, transparent) center / 9% 100% no-repeat;
                         animation: z18-evt-brilla 3.2s cubic-bezier(.45, 0, .55, 1) infinite alternate; }
        @keyframes z18-evt-brilla { from { opacity: .4; transform: scale(.7) rotate(0deg); } to { opacity: 1; transform: scale(1.15) rotate(18deg); } }
        .z18-evt-foco { position: absolute; left: var(--x); top: var(--y); width: var(--s, 1.5rem); height: var(--s, 1.5rem); margin: calc(var(--s, 1.5rem) / -2) 0 0 calc(var(--s, 1.5rem) / -2); border-radius: 50%; opacity: .1;
                        background: radial-gradient(circle, rgb(255 255 255 / .95) 0 12%, rgb(var(--k) / .85) 24%, rgb(var(--k) / .32) 48%, transparent 70%); animation: z18-evt-persigue var(--t, 3.4s) cubic-bezier(.4, 0, .2, 1) infinite; animation-delay: var(--w, 0s); }
        @keyframes z18-evt-persigue { 0%, 58%, 100% { opacity: .08; transform: scale(.65); } 12% { opacity: 1; transform: scale(1.3); } 28% { opacity: .5; transform: scale(1); } }
        @media (prefers-reduced-motion: reduce) {
          .z18-evt-rayos, .z18-evt-esl, .z18-evt-bri, .z18-evt-flare { animation: none; }
          .z18-evt-nv { animation: none; opacity: .75; top: var(--y, 2rem); transform: none; }
          .z18-evt-esl { opacity: .75; } .z18-evt-bri { opacity: .5; }
          .z18-evt-foco { animation: none; opacity: .5; transform: none; }
        }
      `,
      js(ctx) {
        reiniciarAzar();
        const d = new Date(Date.now() - 3 * 3600e3), anio = d.getUTCFullYear() + (d.getUTCMonth() >= 6 ? 1 : 0);     // la cuenta va hasta las 00:00 del 1° de enero que sigue (hora de Montevideo)
        const A = 'var(--tm-a, 255 200 85)', B = 'var(--tm-b, 240 72 84)', C = 'var(--tm-c, 74 205 126)', W = '255 255 255';
        const FOCOS = [[2.6, 27.3, "255 214 70"], [8.3, 28.2, "255 190 60"], [4.4, 23.2, "70 230 120"], [11.2, 22.7, "190 110 255"], [7.2, 17.5, "255 70 90"], [14.1, 10.6, "70 230 120"], [19.9, 6.2, "255 70 90"], [71.3, 3.0, "70 230 120"], [78.6, 5.6, "255 70 90"], [79.9, 6.5, "255 70 90"], [86.7, 10.7, "255 214 70"], [81.9, 15.6, "90 160 255"], [91.5, 15.3, "70 230 120"], [87.1, 19.0, "255 200 60"], [93.8, 19.8, "90 160 255"], [95.4, 23.4, "255 70 90"], [98.0, 30.1, "255 214 70"]];                       // los focos de luz del aro del logo: [x %, y % del dibujo, color 'r g b'] de izquierda a derecha por arriba
        const DESTELLOS = [[26.4, 10.9], [73.5, 11.0], [71.0, 32.5], [19.0, 27.7], [17.7, 35.1], [24.3, 33.6], [27.8, 39.6], [12.0, 61.0], [88.5, 61.0], [22.3, 88.5], [80.9, 89.3], [12.0, 91.3], [88.5, 91.5], [90.0, 29.5]];               // los puntos del logo donde brilla algo (moños, bolas, copos de la cinta…): [x %, y %]
        const CAPAS = [{ n: 7, s: [.62, .95], o: .85, b: 1.4, t: [6.2, 8.6], dx: 2.8 }, { n: 12, s: [.3, .46], o: .95, b: 0, t: [9, 12.5], dx: 2.2 }, { n: 15, s: [.15, .26], o: .7, b: 0, t: [13, 18], dx: 1.2 }];
        let nieve = '';
        CAPAS.forEach(L => {
          for (let i = 0; i < L.n; i++) {
            const t = L.t[0] + azar() * (L.t[1] - L.t[0]);
            nieve += '<i class="z18-evt-nv" style="' + estilo(['--x', (azar() * 100).toFixed(1) + '%'], ['--y', (1 + azar() * 11).toFixed(1) + 'rem'], ['--s', (L.s[0] + azar() * (L.s[1] - L.s[0])).toFixed(2) + 'rem'], ['--o', L.o], ['--b', L.b + 'px'],
              ['--t', t.toFixed(1) + 's'], ['--w', '-' + (azar() * t).toFixed(1) + 's'], ['--dx', ((azar() - .5) * 2 * L.dx).toFixed(1) + 'rem']) + '"></i>';
          }
        });
        let motas = '';                                                                                       // polvo de oro que sube a los costados del logo
        for (let i = 0; i < 10; i++) motas += burbuja((i % 2 ? 73 + azar() * 24 : 3 + azar() * 24).toFixed(1) + '%', (8 + azar() * 6).toFixed(1) + 'rem', (.2 + azar() * .18).toFixed(2), (3.6 + azar() * 2.6).toFixed(1), '-' + (azar() * 5).toFixed(1), ((azar() - .5) * 1.2).toFixed(2), (3 + azar() * 4).toFixed(1));
        const escena = '<div class="z18-evt-escena"><i class="z18-evt-pais"></i><i class="z18-evt-esl"></i><i class="z18-evt-esl z18-evt-esl-b"></i><i class="z18-evt-bri"></i><i class="z18-evt-bri z18-evt-bri-b"></i></div>';
        const TANDA = 3.6;                                                                                    // lo que tarda la ola de luz en darle la vuelta al aro (s)
        const focos = FOCOS.map(([x, y, k], i) => '<i class="z18-evt-foco" style="' + estilo(['--x', x + '%'], ['--y', y + '%'], ['--k', k], ['--s', (1.25 + (i % 3) * .15).toFixed(2) + 'rem'], ['--t', TANDA + 's'], ['--w', (i * TANDA / FOCOS.length - TANDA).toFixed(2) + 's']) + '"></i>').join('');
        const SOBRE = '<i class="z18-evt-flare"></i>' + focos + DESTELLOS.map(([x, y], i) => destello(x, y, [1.2, 1, 1.1, .9][i % 4], (4.6 + (i * 37 % 23) / 10).toFixed(1), '-' + ((i * 53 % 41) / 10).toFixed(1))).join('');
        return armarCapa(ctx, 'navidadnueva', '<div class="z18-evt-cielo"></div>' + zona('<i class="z18-evt-rayos"></i>' + escena + nieve + motas, false) + luces(),
          { cuenta: { hasta: [anio, 1, 1], antes: '🎆 Faltan', ya: '🎆 ¡Feliz Año Nuevo!' }, sobre: SOBRE, pop: [A, B, C, W] });
      }
    },

    /* ── Año Nuevo 🎆 (ver CALENDARIO) ──
       La función grande de la temporada. Noche de fuegos artificiales: cohetes que suben y estallan en cuatro formas (peonia, anillo, sauce, palmera) y cuatro colores, cielo de estrellas que
       centellean, guirnalda de luces que titilan por turnos, destellos y burbujas de champagne sobre el logo (que flota y recibe un brillo de tanto en tanto) y cuenta regresiva hasta las 00:00
       del 1/1: pasada la medianoche el cartel dice «¡Feliz 2027!» y se suma una tanda extra de fuegos. Cada fuego es un cohete (estela) y un estallido: son listas de abajo, fáciles de tocar.
       Paleta, emojis y tiras de las tarjetas en styles.css, sección «EVENTO · AÑO NUEVO». */
    anionuevo: {
      nombre: 'Año Nuevo',
      emoji: '🎆',                                    // lo muestra el interruptor de «Mi cuenta»: «🎆 Tema de Año Nuevo»
      sello: '🎆 Feliz Año Nuevo',                    // el texto de la etiqueta inclinada de la cabecera (cambialo acá)
      logo: 'logo-anionuevo.webp',                    // el logo del evento: en la RAÍZ del repositorio, junto a logo.webp (si el archivo falta, quedan los logos de siempre)
      logoEn: LOGOS_EN,
      css: CSS_CAPA + `
        .z18-evt-cielo { background: radial-gradient(ellipse 60% 75% at 50% 0%, rgb(var(--tm-b, 255 110 190) / .2), transparent 72%), radial-gradient(ellipse 45% 55% at 50% 62%, rgb(var(--tm-a, 255 208 96) / .1), transparent 70%); }
        .z18-evt-luz-a { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 24' width='96' height='24'%3E%3Cpath d='M0 3Q12 13 24 3Q36 13 48 3Q60 13 72 3Q84 13 96 3' fill='none' stroke='%237d6a3a' stroke-width='1.2'/%3E%3Ccircle cx='12' cy='14' r='8' fill='%23ffc83a' opacity='.28'/%3E%3Crect x='10.7' y='7.4' width='2.6' height='3.4' rx='.6' fill='%235b4a22'/%3E%3Cellipse cx='12' cy='13.6' rx='3' ry='3.7' fill='%23ffc83a'/%3E%3Ccircle cx='11' cy='12.5' r='.95' fill='%23fff' opacity='.75'/%3E%3Ccircle cx='60' cy='14' r='8' fill='%233cd0ff' opacity='.28'/%3E%3Crect x='58.7' y='7.4' width='2.6' height='3.4' rx='.6' fill='%235b4a22'/%3E%3Cellipse cx='60' cy='13.6' rx='3' ry='3.7' fill='%233cd0ff'/%3E%3Ccircle cx='59' cy='12.5' r='.95' fill='%23fff' opacity='.75'/%3E%3C/svg%3E"); }
        .z18-evt-luz-b { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 24' width='96' height='24'%3E%3Cpath d='M0 3Q12 13 24 3Q36 13 48 3Q60 13 72 3Q84 13 96 3' fill='none' stroke='%237d6a3a' stroke-width='1.2'/%3E%3Ccircle cx='36' cy='14' r='8' fill='%23ff4fa3' opacity='.28'/%3E%3Crect x='34.7' y='7.4' width='2.6' height='3.4' rx='.6' fill='%235b4a22'/%3E%3Cellipse cx='36' cy='13.6' rx='3' ry='3.7' fill='%23ff4fa3'/%3E%3Ccircle cx='35' cy='12.5' r='.95' fill='%23fff' opacity='.75'/%3E%3Ccircle cx='84' cy='14' r='8' fill='%23ffc83a' opacity='.28'/%3E%3Crect x='82.7' y='7.4' width='2.6' height='3.4' rx='.6' fill='%235b4a22'/%3E%3Cellipse cx='84' cy='13.6' rx='3' ry='3.7' fill='%23ffc83a'/%3E%3Ccircle cx='83' cy='12.5' r='.95' fill='%23fff' opacity='.75'/%3E%3C/svg%3E"); }
        /* Estrellitas del cielo: puntos de luz que centellean */
        .z18-evt-estr { position: absolute; left: var(--x); top: var(--y); width: var(--s); height: var(--s); border-radius: 50%; background: rgb(var(--tm-a, 255 208 96)); opacity: .2;
                        box-shadow: 0 0 .4rem rgb(var(--tm-a, 255 208 96) / .9); animation: z18-evt-centella var(--t) cubic-bezier(.42, 0, .58, 1) infinite alternate; animation-delay: var(--w); }
        /* Fuegos artificiales: la estela del cohete sube hasta el punto del estallido (a los ~30 % del ciclo) y ahí se abre: cada chispa es una sombra de la mota del centro (la arma el JS) */
        .z18-evt-estela { position: absolute; left: calc(50% + var(--dx)); top: var(--y); width: .14rem; height: 4.5rem; margin-left: -.07rem; border-radius: .1rem; opacity: 0;
                          background: linear-gradient(to top, transparent, rgb(var(--k))); animation: z18-evt-sube var(--t) cubic-bezier(.3, .55, .45, 1) infinite; animation-delay: var(--w); }
        .z18-evt-fw { position: absolute; left: calc(50% + var(--dx)); top: var(--y); width: .3rem; height: .3rem; margin: -.15rem 0 0 -.15rem; border-radius: 50%; background: rgb(var(--k)); opacity: 0; transform: scale(.06);
                      filter: ${SOMBRA}(0 0 .35rem rgb(var(--k) / .95)); animation: z18-evt-estalla var(--t) linear infinite; animation-delay: var(--w); }
        .z18-evt-fw-sauce { animation-name: z18-evt-sauce; }
        /* Los rayos del estallido (peonia y anillo): una corona de rayitos finos que sale del centro; las chispas de las sombras quedan más afuera y siguen cayendo */
        .z18-evt-fw-peonia::before, .z18-evt-fw-anillo::before { content: ""; position: absolute; left: 50%; top: 50%; width: calc(var(--R) * 2); height: calc(var(--R) * 2); margin: calc(var(--R) * -1) 0 0 calc(var(--R) * -1);
                      border-radius: 50%; background: repeating-conic-gradient(rgb(var(--k)) 0 2.2deg, transparent 2.2deg 13deg);
                      -webkit-mask-image: radial-gradient(circle closest-side, transparent 34%, #000 44%, #000 74%, transparent 100%); mask-image: radial-gradient(circle closest-side, transparent 34%, #000 44%, #000 74%, transparent 100%); }
        @keyframes z18-evt-sube { 0% { opacity: 0; transform: translateY(5.5rem); } 3% { opacity: .95; } 29% { opacity: .95; transform: translateY(0); } 32%, 100% { opacity: 0; transform: translateY(-.3rem); } }
        @keyframes z18-evt-estalla {
          0%, 29% { opacity: 0; transform: translateY(0) scale(.06); }
          30% { opacity: 1; transform: translateY(0) scale(.06); animation-timing-function: cubic-bezier(.1, .75, .25, 1); }
          52% { opacity: 1; transform: translateY(0) scale(1); animation-timing-function: cubic-bezier(.3, 0, .7, 1); }
          80%, 100% { opacity: 0; transform: translateY(1rem) scale(1.04); }
        }
        @keyframes z18-evt-sauce {
          0%, 29% { opacity: 0; transform: translateY(0) scale(.06); }
          30% { opacity: 1; transform: translateY(0) scale(.06); animation-timing-function: cubic-bezier(.1, .75, .25, 1); }
          46% { opacity: 1; transform: translateY(0) scale(1); animation-timing-function: cubic-bezier(.3, 0, .7, 1); }
          92%, 100% { opacity: 0; transform: translateY(2.3rem) scale(1.02); }
        }
        /* Los de «lejos» (pantallas anchas) y los «extra» (la función de medianoche) se muestran solo cuando corresponde */
        .z18-evt-lejos, .z18-evt-muylejos, .z18-evt-extra { display: none; }
        @media (min-width: 640px) { .z18-evt-lejos { display: block; } }
        @media (min-width: 1024px) { .z18-evt-muylejos { display: block; } }
        .z18-evt-brindis .z18-evt-extra { display: block; }
        .z18-evt-brindis .z18-evt-fw, .z18-evt-brindis .z18-evt-estela { animation-duration: calc(var(--t) * .72); }
        @media (prefers-reduced-motion: reduce) {
          .z18-evt-fw { animation: none; opacity: .6; transform: scale(.9); } .z18-evt-estela { display: none; } .z18-evt-estr { animation: none; opacity: .7; transform: none; }
        }
      `,
      js(ctx) {
        reiniciarAzar();
        const A = 'var(--tm-a, 255 208 96)', B = 'var(--tm-b, 255 110 190)', C = 'var(--tm-c, 90 220 255)', P = 'var(--z-gold, 232 236 250)';
        const estallido = (tipo, R) => {                // la lista de sombras de un estallido: chispas en anillos alrededor del centro (cada una, un punto de luz)
          const pts = [];
          const anillo = (n, r, giro, caida) => { for (let i = 0; i < n; i++) { const a = giro + i * 6.2832 / n; pts.push([r * Math.cos(a), r * Math.sin(a) + (caida || 0) * r * (1 + Math.sin(a)) / 2]); } };
          if (tipo === 'peonia') { anillo(16, R, 0); anillo(10, R * .62, .31); anillo(6, R * .3, 0); }
          else if (tipo === 'anillo') { anillo(24, R, 0); anillo(14, R * .74, .22); }
          else if (tipo === 'sauce') { anillo(18, R, 0, .35); anillo(12, R * .66, .26, .22); }
          else { for (let j = 0; j < 8; j++) for (let q = 1; q <= 3; q++) pts.push([R * q / 3 * Math.cos(j * .7854), R * q / 3 * Math.sin(j * .7854)]); }       // palmera: ocho brazos con tres chispas
          return pts.map(p => p[0].toFixed(2) + 'rem ' + p[1].toFixed(2) + 'rem 0 0 rgb(var(--k))').join(',');
        };
        // cada fuego: [separación del centro (rem), altura del estallido (rem), radio (rem), duración del ciclo (s), demora (s), color, forma]
        const fuego = ([dx, y, R, t, w, k, tipo], clase) => {
          const base = estilo(['--dx', dx + 'rem'], ['--y', y + 'rem'], ['--R', R + 'rem'], ['--t', t + 's'], ['--w', w + 's'], ['--k', k]);
          return '<i class="z18-evt-estela ' + clase + '" style="' + base + '"></i><i class="z18-evt-fw z18-evt-fw-' + tipo + ' ' + clase + '" style="' + base + ';box-shadow:' + estallido(tipo, R) + '"></i>';
        };
        const CERCA = [[-8.4, 4.4, 3.4, 3.9, -.6, A, 'peonia'], [8.6, 6.6, 3.8, 4.5, -2.1, B, 'peonia'], [-4.8, 2.2, 2.6, 3.6, -1.5, C, 'anillo'], [5.4, 2.6, 2.8, 4.2, -2.9, P, 'palmera'],
                       [-11, 8.4, 2.7, 4.8, -3.4, B, 'anillo'], [11.2, 3, 2.4, 3.8, -.3, A, 'sauce'], [-6.8, 9.8, 2.2, 4.4, -1.1, C, 'peonia'], [7.2, 10.2, 2.4, 4, -3.7, A, 'anillo']];
        const LEJOS = [[-14.5, 4.2, 3.4, 4.3, -1.2, A, 'sauce'], [15.8, 7.4, 3.4, 4.9, -3.1, C, 'peonia'], [-19.5, 8.6, 3.8, 4.6, -2.3, B, 'peonia'], [21, 3.4, 3, 4.1, -.9, P, 'anillo'],
                       [-25, 4.8, 3.4, 5.2, -4.1, C, 'palmera'], [26.5, 9, 3.6, 4.8, -.2, A, 'peonia']];
        const MUYLEJOS = [[-31, 6.4, 3.6, 5, -2, B, 'anillo'], [31.5, 3.8, 3.2, 4.4, -3.6, P, 'peonia']];
        const EXTRA = [[-6.5, 5.5, 3.6, 3.3, -.5, A, 'peonia'], [6.8, 4.4, 3.4, 3.6, -1.9, B, 'anillo'], [-2, 3.2, 2.8, 3.1, -1.1, C, 'sauce'], [2.4, 7.6, 3.2, 3.8, -2.7, P, 'peonia'],
                       [-13, 6, 3.2, 3.4, -2.2, A, 'anillo'], [13.5, 8.2, 3.2, 3.5, -1.4, C, 'peonia']];
        let estr = '';
        for (let i = 0; i < 22; i++) estr += '<i class="z18-evt-estr" style="' + estilo(['--x', (azar() * 100).toFixed(1) + '%'], ['--y', (1.4 + azar() * 12.2).toFixed(1) + 'rem'], ['--s', (.1 + azar() * .1).toFixed(2) + 'rem'], ['--t', (1.6 + azar() * 2.6).toFixed(1) + 's'], ['--w', '-' + (azar() * 4).toFixed(1) + 's']) + '"></i>';
        // sobre el logo (x, y en % del dibujo; tamaño rem; ciclo s; demora s): el sombrero y el 2027, los dos estallidos del dibujo, las copas, el moño de abajo y el aro dorado
        const SOBRE = [[43, 9, 1.1, 5.3, -.4], [60, 14.5, .9, 6.1, -2.8], [22, 23, 1.3, 4.7, -1.6], [78, 23, 1.3, 5.7, -3.9], [12.5, 33, .9, 6.4, -.9], [87.5, 33, .9, 5.1, -4.4], [72, 94, 1, 5.8, -2.2], [6, 62, .8, 6.8, -5.1], [95, 55, .8, 4.9, -3.3]]
          .map(d => destello(...d)).join('')
          + [[13.2, 45, .3, 3.1, -.2, .2, 1.5], [14.6, 43, .22, 3.7, -1.4, -.1, 1.5], [12.2, 46, .26, 2.8, -2.2, -.25, 1.5], [86.8, 45, .3, 3.4, -.8, -.2, 1.5], [85.4, 43, .22, 3.9, -2.6, .1, 1.5], [87.8, 46, .26, 3, -1.9, .25, 1.5]]
            .map(d => burbuja(d[0] + '%', d[1] + '%', d[2], d[3], d[4], d[5], d[6])).join('');
        return armarCapa(ctx, 'anionuevo', '<div class="z18-evt-cielo"></div>' + zona(estr + CERCA.map(f => fuego(f, '')).join('') + LEJOS.map(f => fuego(f, 'z18-evt-lejos')).join('') + MUYLEJOS.map(f => fuego(f, 'z18-evt-muylejos')).join('')
          + EXTRA.map(f => fuego(f, 'z18-evt-extra')).join(''), true) + luces(), { cuenta: { hasta: [2027, 1, 1], antes: '🕛 Faltan', ya: '🎆 ¡Feliz 2027!' }, sobre: SOBRE, pop: [A, B, C, P] });
      }
    },

    /* ── Reyes 👑 (ver CALENDARIO) ──
       Noche de la estrella: cielo azul con estrellas que centellean y estrellas fugaces, la caravana de los tres reyes cruzando las dunas, polvo de oro que sube, guirnalda de estrellitas,
       el destello grande de la estrella de Belén sobre el dibujo del logo y cuenta regresiva hasta las 00:00 del 6/1 (después: «¡Hoy es Reyes!»). Paleta y emojis en styles.css, sección «EVENTO · REYES». */
    reyes: {
      nombre: 'Reyes',
      emoji: '👑',                                    // lo muestra el interruptor de «Mi cuenta»: «👑 Tema de Reyes»
      sello: '👑 Día de Reyes',                       // el texto de la etiqueta inclinada de la cabecera (cambialo acá)
      logo: 'logo-reyes.webp',                        // el logo del evento: en la RAÍZ del repositorio, junto a logo.webp (si el archivo falta, quedan los logos de siempre)
      logoEn: LOGOS_EN,
      css: CSS_CAPA + `
        .z18-evt-cielo { background: radial-gradient(ellipse 65% 80% at 50% 0%, rgb(var(--tm-b, 150 190 255) / .22), transparent 72%), radial-gradient(ellipse 55% 40% at 50% 100%, rgb(var(--tm-a, 255 214 102) / .1), transparent 72%); }
        .z18-evt-luz-a { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 24' width='96' height='24'%3E%3Cpath d='M0 3Q12 13 24 3Q36 13 48 3Q60 13 72 3Q84 13 96 3' fill='none' stroke='%237d6a3a' stroke-width='1.2'/%3E%3Ccircle cx='12' cy='14' r='7.5' fill='%23ffd45a' opacity='.22'/%3E%3Cpath d='M12 7.6V9' stroke='%237d6a3a' stroke-width='.9'/%3E%3Cpath d='M12 8.8L13.56 12.44L17.2 14L13.56 15.56L12 19.2L10.44 15.56L6.8 14L10.44 12.44Z' fill='%23ffd45a'/%3E%3Ccircle cx='60' cy='14' r='7.5' fill='%239dc2ff' opacity='.22'/%3E%3Cpath d='M60 7.6V9' stroke='%237d6a3a' stroke-width='.9'/%3E%3Cpath d='M60 8.8L61.56 12.44L65.2 14L61.56 15.56L60 19.2L58.44 15.56L54.8 14L58.44 12.44Z' fill='%239dc2ff'/%3E%3C/svg%3E"); }
        .z18-evt-luz-b { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 24' width='96' height='24'%3E%3Cpath d='M0 3Q12 13 24 3Q36 13 48 3Q60 13 72 3Q84 13 96 3' fill='none' stroke='%237d6a3a' stroke-width='1.2'/%3E%3Ccircle cx='36' cy='14' r='7.5' fill='%23fff1c2' opacity='.22'/%3E%3Cpath d='M36 7.6V9' stroke='%237d6a3a' stroke-width='.9'/%3E%3Cpath d='M36 8.8L37.56 12.44L41.2 14L37.56 15.56L36 19.2L34.44 15.56L30.8 14L34.44 12.44Z' fill='%23fff1c2'/%3E%3Ccircle cx='84' cy='14' r='7.5' fill='%23ffd45a' opacity='.22'/%3E%3Cpath d='M84 7.6V9' stroke='%237d6a3a' stroke-width='.9'/%3E%3Cpath d='M84 8.8L85.56 12.44L89.2 14L85.56 15.56L84 19.2L82.44 15.56L78.8 14L82.44 12.44Z' fill='%23ffd45a'/%3E%3C/svg%3E"); }
        /* Cielo: estrellas de cuatro puntas que centellean */
        .z18-evt-astro { position: absolute; left: var(--x); top: var(--y); width: var(--s); height: var(--s); background: rgb(var(--k)); opacity: .2;
                         clip-path: polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%); animation: z18-evt-centella var(--t) cubic-bezier(.42, 0, .58, 1) infinite alternate; animation-delay: var(--w); }
        /* Estrellas fugaces: una raya con cabeza que cruza el cielo cada tanto (la cabeza es el extremo claro) */
        .z18-evt-fugaz { position: absolute; left: var(--x); top: var(--y); width: 6rem; height: .12rem; border-radius: .1rem; opacity: 0;
                         background: linear-gradient(90deg, transparent, rgb(var(--tm-c, 255 244 214))); transform: rotate(var(--r)); animation: z18-evt-fugaz var(--t) linear infinite; animation-delay: var(--w); }
        @keyframes z18-evt-fugaz { 0%, 60% { opacity: 0; transform: rotate(var(--r)) translateX(0); } 63% { opacity: 1; } 76% { opacity: 1; } 80%, 100% { opacity: 0; transform: rotate(var(--r)) translateX(10rem); } }
        /* Dunas y caravana: los tres reyes en camello cruzan despacio de lado a lado por el pie de la zona */
        .z18-evt-dunas { position: absolute; left: 0; bottom: 0; width: 100%; height: 3.4rem; }
        .z18-evt-dunas path { fill: rgb(var(--tm-b, 150 190 255) / .16); }
        .z18-evt-dunas path + path { fill: rgb(var(--tm-a, 255 214 102) / .12); }
        .z18-evt-caravana { position: absolute; left: 0; bottom: 1rem; width: 10rem; height: 2.9rem; fill: rgb(var(--tm-a, 255 214 102) / .9); animation: z18-evt-camina 75s linear infinite; }
        @keyframes z18-evt-camina { from { transform: translateX(-11rem); } to { transform: translateX(100vw); } }
        /* Polvo de oro que sube (las burbujas de siempre, doradas) */
        .z18-evt-polvo { background: rgb(var(--tm-a, 255 214 102)); }
        /* La estrella de Belén del dibujo: un destello grande que late sobre ella */
        .z18-evt-flare { position: absolute; left: 87%; top: 14%; width: 4.4rem; height: 4.4rem; margin: -2.2rem 0 0 -2.2rem;
                         background: radial-gradient(circle, #fff 0 7%, rgb(var(--tm-a, 255 214 102) / .7) 8% 17%, transparent 46%),
                                     linear-gradient(90deg, transparent, rgb(255 246 205 / .95) 50%, transparent) center / 100% 5% no-repeat,
                                     linear-gradient(0deg, transparent, rgb(255 246 205 / .95) 50%, transparent) center / 5% 100% no-repeat;
                         animation: z18-evt-brilla 3.6s cubic-bezier(.42, 0, .58, 1) infinite alternate; }
        @keyframes z18-evt-brilla { from { transform: scale(.72) rotate(-6deg); opacity: .75; } to { transform: scale(1.12) rotate(6deg); opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .z18-evt-astro { animation: none; opacity: .85; transform: none; } .z18-evt-fugaz { display: none; } .z18-evt-caravana { animation: none; transform: translateX(32vw); } .z18-evt-flare { animation: none; } }
      `,
      js(ctx) {
        reiniciarAzar();
        const A = 'var(--tm-a, 255 214 102)', B = 'var(--tm-b, 150 190 255)', C = 'var(--tm-c, 255 244 214)';
        let astros = '';
        for (let i = 0; i < 26; i++) {
          astros += '<i class="z18-evt-astro" style="' + estilo(['--x', (azar() * 100).toFixed(1) + '%'], ['--y', (1.3 + azar() * 11).toFixed(1) + 'rem'], ['--s', (.45 + azar() * .55).toFixed(2) + 'rem'],
            ['--t', (1.8 + azar() * 2.8).toFixed(1) + 's'], ['--w', '-' + (azar() * 5).toFixed(1) + 's'], ['--k', [A, C, B, C][i % 4]]) + '"></i>';
        }
        const fugaz = (x, y, r, t, w) => '<i class="z18-evt-fugaz" style="' + estilo(['--x', x + '%'], ['--y', y + 'rem'], ['--r', r + 'deg'], ['--t', t + 's'], ['--w', w + 's']) + '"></i>';
        const CAMELLO = '<g id="z18-evt-camello"><path d="M3 17Q3 13.5 8 13.5L27 13.5Q31 13.5 32 10.5L35.5 3.5Q37 .5 40.5 1.4L45 3.2Q47.4 4.4 45.8 6.4L42 7.6L40.2 14.2Q38.4 21 34.4 22L34.4 37L31.2 37L30.2 23.4L15.4 23.4L14.4 37L11.2 37L10.4 23.4Q3 23.4 3 17Z"/>'
          + '<ellipse cx="18.5" cy="11.6" rx="6" ry="4.6"/></g><g id="z18-evt-rey"><circle cx="0" cy="-3.4" r="2.5"/><path d="M-3.6 -1L3.6 -1L5.2 8L-5.2 8Z"/><path d="M-2.4 -5.4L-2.4 -8L-1 -6.2L0 -8.6L1 -6.2L2.4 -8L2.4 -5.4Z"/></g>';
        const CARAVANA = '<svg class="z18-evt-caravana" viewBox="0 0 168 48" focusable="false" aria-hidden="true"><defs>' + CAMELLO + '</defs>'
          + '<use href="#z18-evt-camello" x="0" y="8"/><use href="#z18-evt-rey" x="21" y="9"/><use href="#z18-evt-camello" x="56" y="10"/><use href="#z18-evt-rey" x="77" y="11"/>'
          + '<use href="#z18-evt-camello" x="112" y="8"/><use href="#z18-evt-rey" x="133" y="9"/></svg>';
        const DUNAS = '<svg class="z18-evt-dunas" viewBox="0 0 400 40" preserveAspectRatio="none" focusable="false" aria-hidden="true"><path d="M0 40V26Q50 6 110 22T230 20T330 16T400 22V40Z"/><path d="M0 40V32Q70 18 150 30T300 28T400 30V40Z"/></svg>';
        let polvo = '';
        for (let i = 0; i < 12; i++) polvo += burbuja((azar() * 100).toFixed(1) + '%', (9 + azar() * 4).toFixed(1) + 'rem', (.2 + azar() * .14).toFixed(2), (6 + azar() * 4).toFixed(1), '-' + (azar() * 9).toFixed(1), ((azar() - .5) * 1.4).toFixed(2), (5 + azar() * 5).toFixed(1), 'z18-evt-polvo');
        // sobre el logo: la estrella de Belén (destello grande), las coronas, los regalos y la cinta
        const SOBRE = '<i class="z18-evt-flare"></i>' + [[47, 9, 1, 5.2, -1], [16, 14, .9, 6, -3.3], [73, 17, .9, 5.5, -4.5], [13, 50, .8, 6.2, -2], [88, 50, .8, 5, -4], [30, 92, .9, 5.8, -.6], [78, 92, .9, 6.4, -3.1]].map(d => destello(...d)).join('');
        return armarCapa(ctx, 'reyes', '<div class="z18-evt-cielo"></div>' + zona(astros + fugaz(78, 1.6, 152, 9, -2) + fugaz(22, 3, 28, 13, -8) + DUNAS + CARAVANA + polvo, true) + luces(),
          { cuenta: { hasta: [2027, 1, 6], antes: '⭐ Faltan', ya: '👑 ¡Hoy es Reyes!' }, sobre: SOBRE, pop: [A, B, C] });
      }
    },

    /* ── Verano ☀️ (ver CALENDARIO) ──
       Playa: un resplandor de sol con rayos que giran muy despacio detrás del logo, dos palmeras que se mecen en las esquinas, gaviotas que cruzan, tres capas de olas con espuma al pie de
       la cabecera y destellos de sol sobre los lentes y el agua del logo. Paleta y emojis en styles.css, sección «EVENTO · VERANO». */
    verano: {
      nombre: 'Verano',
      emoji: '☀️',                                    // lo muestra el interruptor de «Mi cuenta»: «☀️ Tema de Verano»
      sello: '☀️ Verano Z18',                         // el texto de la etiqueta inclinada de la cabecera (cambialo acá)
      logo: 'logo-verano.webp',                       // el logo del evento: en la RAÍZ del repositorio, junto a logo.webp (si el archivo falta, quedan los logos de siempre)
      logoEn: LOGOS_EN,
      css: CSS_CAPA + `
        .z18-evt-cielo { background: radial-gradient(ellipse 60% 80% at 50% 25%, rgb(var(--tm-a, 255 200 61) / .24), transparent 70%); }
        /* Resplandor del sol detrás del logo y sus rayos, que giran muy despacio */
        .z18-evt-halo { position: absolute; left: 50%; top: calc(2.5rem + var(--logo) / 2); width: calc(var(--logo) * 1.9); height: calc(var(--logo) * 1.9); margin: calc(var(--logo) * -.95) 0 0 calc(var(--logo) * -.95);
                        border-radius: 50%; background: radial-gradient(circle, rgb(255 226 120 / .5) 0, rgb(255 180 50 / .26) 42%, transparent 68%); animation: z18-evt-late-sol 6s cubic-bezier(.42, 0, .58, 1) infinite alternate; }
        @keyframes z18-evt-late-sol { from { transform: scale(.94); opacity: .8; } to { transform: scale(1.06); opacity: 1; } }
        .z18-evt-rayos { position: absolute; left: 50%; top: calc(2.5rem + var(--logo) / 2); width: calc(var(--logo) * 2.3); height: calc(var(--logo) * 2.3);
                         margin: calc(var(--logo) * -1.15) 0 0 calc(var(--logo) * -1.15); border-radius: 50%;
                         background: repeating-conic-gradient(rgb(var(--tm-a, 255 200 61) / .42) 0 5deg, transparent 5deg 18deg);
                         -webkit-mask-image: radial-gradient(circle, transparent 24%, #000 30%, transparent 66%); mask-image: radial-gradient(circle, transparent 24%, #000 30%, transparent 66%);
                         animation: z18-evt-gira 90s linear infinite; }
        @keyframes z18-evt-gira { to { transform: rotate(360deg); } }
        /* Palmeras en las esquinas de arriba (la derecha es la izquierda espejada): se mecen apenas con el viento */
        .z18-evt-palma { position: absolute; top: -.8rem; width: 8.2rem; height: auto; overflow: visible; transform-origin: 0 0; animation: z18-evt-mece 6.5s cubic-bezier(.42, 0, .58, 1) infinite alternate; }
        .z18-evt-palma-izq { left: max(-1.4rem, calc(50% - 21rem)); }
        .z18-evt-palma-der { right: max(-1.4rem, calc(50% - 21rem)); transform-origin: 100% 0; animation-delay: -3.2s; }
        @keyframes z18-evt-mece { from { transform: rotate(-2.6deg); } to { transform: rotate(2.4deg); } }
        /* Gaviotas: cruzan de lado a lado a distintas alturas, moviendo las alas */
        .z18-evt-vuelo { position: absolute; left: 0; top: var(--y); width: 1.7rem; animation: z18-evt-vuela var(--t) linear infinite; animation-delay: var(--w); }
        .z18-evt-gaviota { display: block; width: 100%; height: auto; fill: none; stroke: rgb(var(--z-gold, 94 234 212)); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; transform-origin: 50% 80%; animation: z18-evt-aletea .8s cubic-bezier(.42, 0, .58, 1) infinite alternate; }
        @keyframes z18-evt-vuela { from { transform: translateX(-3rem); } to { transform: translateX(100vw); } }
        @keyframes z18-evt-aletea { from { transform: scaleY(1); } to { transform: scaleY(.5); } }
        /* Olas al pie de la cabecera: tres capas que se deslizan, con la cresta de espuma (el dibujo se repite cada media ola, así el corte no se nota) */
        .z18-evt-ola { position: absolute; left: 0; bottom: 0; width: 200%; height: 2.8rem; animation: z18-evt-oleaje 12s linear infinite; }
        .z18-evt-ola path { fill: rgb(var(--tm-b, 94 234 212) / .35); }
        .z18-evt-ola .z18-evt-cresta { fill: none; stroke: rgb(255 255 255 / .55); stroke-width: 1.3; vector-effect: non-scaling-stroke; }
        .z18-evt-ola2 { height: 2.1rem; animation-duration: 17s; animation-direction: reverse; }
        .z18-evt-ola2 path { fill: rgb(var(--tm-b, 94 234 212) / .6); }
        .z18-evt-ola3 { height: 1.5rem; animation-duration: 9s; }
        .z18-evt-ola3 path { fill: rgb(var(--tm-b, 94 234 212) / .85); }
        @keyframes z18-evt-oleaje { to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) { .z18-evt-halo, .z18-evt-rayos, .z18-evt-palma, .z18-evt-gaviota, .z18-evt-ola { animation: none; } .z18-evt-vuelo { animation: none; transform: translateX(var(--q)); } }
      `,
      js(ctx) {
        reiniciarAzar();
        let d = 'M0 22';
        for (let x = 0; x < 800; x += 200) d += 'C' + (x + 50) + ' 4 ' + (x + 150) + ' 40 ' + (x + 200) + ' 22';       // cuatro olas seguidas (el dibujo se repite cada 200)
        const ola = clase => '<svg class="z18-evt-ola ' + clase + '" viewBox="0 0 800 40" preserveAspectRatio="none" focusable="false" aria-hidden="true"><path d="' + d + 'V40H0Z"/><path class="z18-evt-cresta" d="' + d + '"/></svg>';
        const FRONDA = (() => {                         // una hoja de palmera: un tallo curvo y hojitas a los dos lados (los puntos salen de la curva: no hay nada dibujado a mano)
          const P0 = [2, 4], P1 = [58, -12], P2 = [106, 54], f = v => v.toFixed(1);
          const pt = t => [(1 - t) * (1 - t) * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0], (1 - t) * (1 - t) * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1]];
          const tg = t => { const dx = 2 * (1 - t) * (P1[0] - P0[0]) + 2 * t * (P2[0] - P1[0]), dy = 2 * (1 - t) * (P1[1] - P0[1]) + 2 * t * (P2[1] - P1[1]), n = Math.hypot(dx, dy); return [dx / n, dy / n]; };
          let claras = '', oscuras = '';
          for (let i = 0; i < 17; i++) {
            const t = .08 + i * .054, p = pt(t), u = tg(t), L = 6 + 21 * Math.pow(Math.sin(Math.PI * Math.min(t * 1.02, 1)), .8);
            [-1, 1].forEach(lado => {
              const a = lado * (1.12 - .32 * t), dx = u[0] * Math.cos(a) - u[1] * Math.sin(a), dy = u[0] * Math.sin(a) + u[1] * Math.cos(a);
              const ex = p[0] + dx * L, ey = p[1] + dy * L + L * .45, mx = p[0] + dx * L * .5, my = p[1] + dy * L * .5 + L * .02, nx = -dy, ny = dx, w = 1.5 + L * .045;
              const hoja = 'M' + f(p[0] + nx * .7) + ' ' + f(p[1] + ny * .7) + 'Q' + f(mx + nx * w) + ' ' + f(my + ny * w) + ' ' + f(ex) + ' ' + f(ey) + 'Q' + f(mx - nx * w * .5) + ' ' + f(my - ny * w * .5) + ' ' + f(p[0] - nx * .7) + ' ' + f(p[1] - ny * .7) + 'Z';
              if (lado > 0) claras += hoja; else oscuras += hoja;
            });
          }
          return '<path d="' + oscuras + '" fill="#17914b"/><path d="' + claras + '" fill="#2cc46a"/><path d="M' + P0.join(' ') + 'Q' + P1.join(' ') + ' ' + P2.join(' ') + '" fill="none" stroke="#6b8f3a" stroke-width="2.4" stroke-linecap="round"/>';
        })();
        const palma = lado => '<svg class="z18-evt-palma z18-evt-palma-' + lado + '" viewBox="-6 -22 124 92" focusable="false" aria-hidden="true">'
          + (lado === 'der' ? '<g transform="matrix(-1 0 0 1 112 0)">' + FRONDA + '</g>' : FRONDA) + '</svg>';       // la de la derecha es la misma hoja espejada
        const gaviota = (y, t, w, q) => '<i class="z18-evt-vuelo" style="' + estilo(['--y', y + 'rem'], ['--t', t + 's'], ['--w', w + 's'], ['--q', q + 'vw']) + '"><svg class="z18-evt-gaviota" viewBox="0 0 30 12" focusable="false" aria-hidden="true"><path d="M1 8Q8 -1 15 7Q22 -1 29 8"/></svg></i>';
        // sobre el logo: lentes de sol, el cartel, las salpicaduras de agua y los lentes de abajo
        const SOBRE = [[40, 27, 1, 5.4, -.7], [61, 27, 1, 6.2, -3.1], [6, 76, .9, 5.1, -2.2], [94, 76, .9, 6.6, -4.4], [87, 37, 1, 5.8, -1.6], [45, 90, .8, 6.9, -5.2]].map(d => destello(...d)).join('');
        return armarCapa(ctx, 'verano', '<div class="z18-evt-cielo"></div>' + zona('<i class="z18-evt-rayos"></i><i class="z18-evt-halo"></i>' + palma('izq') + palma('der')
          + gaviota(3.4, 34, -6, 20) + gaviota(6.2, 46, -22, 55) + gaviota(2.2, 28, -15, 78), true) + ola('') + ola('z18-evt-ola2') + ola('z18-evt-ola3'), { sobre: SOBRE, pop: ['var(--tm-a, 255 200 61)', 'var(--tm-b, 94 234 212)', 'var(--tm-c, 255 107 87)'] });
      }
    },

    /* ── Carnaval 🥁 (ver CALENDARIO) ──
       Fiesta: dos reflectores de colores que barren la cabecera, banderines que ondean arriba, serpentinas que cuelgan y se mecen a los costados, confeti de tres formas que cae por la zona
       del logo, el logo que «baila» y destellos sobre la máscara, los tambores y la cinta. Paleta y emojis en styles.css, sección «EVENTO · CARNAVAL». */
    carnaval: {
      nombre: 'Carnaval',
      emoji: '🥁',                                    // lo muestra el interruptor de «Mi cuenta»: «🥁 Tema de Carnaval»
      sello: '🥁 ¡Carnaval!',                         // el texto de la etiqueta inclinada de la cabecera (cambialo acá)
      logo: 'logo-carnaval.webp',                     // el logo del evento: en la RAÍZ del repositorio, junto a logo.webp (si el archivo falta, quedan los logos de siempre)
      logoEn: LOGOS_EN,
      css: CSS_CAPA + `
        .z18-evt-cielo { background: radial-gradient(ellipse 45% 70% at 18% 0%, rgb(var(--tm-b, 255 60 170) / .2), transparent 70%), radial-gradient(ellipse 45% 70% at 82% 0%, rgb(var(--z-gold, 90 224 255) / .16), transparent 70%); }
        /* Reflectores: dos conos de luz que barren de lado a lado (en modo oscuro se suman a la luz de atrás) */
        .z18-evt-foco { position: absolute; top: -1rem; width: 9rem; height: 17rem; transform-origin: 50% 0; opacity: .5; clip-path: polygon(44% 0, 56% 0, 100% 100%, 0 100%);
                        background: linear-gradient(to bottom, rgb(var(--k) / .6), rgb(var(--k) / 0) 88%); }
        html:not([data-theme="light"]) .z18-evt-foco { mix-blend-mode: screen; }
        html[data-theme="light"] .z18-evt-foco { opacity: .28; }
        .z18-evt-foco-izq { left: max(-3rem, calc(50% - 15rem)); --k: var(--tm-b, 255 60 170); animation: z18-evt-barre-izq 5.5s cubic-bezier(.45, 0, .55, 1) infinite alternate; }
        .z18-evt-foco-der { right: max(-3rem, calc(50% - 15rem)); --k: var(--tm-c, 60 230 130); animation: z18-evt-barre-der 5.5s cubic-bezier(.45, 0, .55, 1) -2.7s infinite alternate; }
        @keyframes z18-evt-barre-izq { from { transform: rotate(-20deg); } to { transform: rotate(12deg); } }
        @keyframes z18-evt-barre-der { from { transform: rotate(20deg); } to { transform: rotate(-12deg); } }
        /* Banderines colgados arriba de lado a lado: todo el hilo ondea apenas */
        .z18-evt-banderas { position: absolute; left: -8%; right: -8%; top: 0; height: 1.65rem; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 88 26' width='88' height='26'%3E%3Cpath d='M0 2Q11 6 22 2Q33 6 44 2Q55 6 66 2Q77 6 88 2' fill='none' stroke='%237a6a8a' stroke-width='1'/%3E%3Cpath d='M2.5 3.1Q11 6.2 19.5 3.1L11 22Z' fill='%23ffd23d'/%3E%3Cpath d='M2.5 3.1Q11 6.2 19.5 3.1L11 22Z' fill='none' stroke='%23fff' stroke-opacity='.4' stroke-width='.6'/%3E%3Cpath d='M24.5 3.1Q33 6.2 41.5 3.1L33 22Z' fill='%23ff3fa4'/%3E%3Cpath d='M24.5 3.1Q33 6.2 41.5 3.1L33 22Z' fill='none' stroke='%23fff' stroke-opacity='.4' stroke-width='.6'/%3E%3Cpath d='M46.5 3.1Q55 6.2 63.5 3.1L55 22Z' fill='%232fd08a'/%3E%3Cpath d='M46.5 3.1Q55 6.2 63.5 3.1L55 22Z' fill='none' stroke='%23fff' stroke-opacity='.4' stroke-width='.6'/%3E%3Cpath d='M68.5 3.1Q77 6.2 85.5 3.1L77 22Z' fill='%233cc8ff'/%3E%3Cpath d='M68.5 3.1Q77 6.2 85.5 3.1L77 22Z' fill='none' stroke='%23fff' stroke-opacity='.4' stroke-width='.6'/%3E%3C/svg%3E") repeat-x 0 0 / 88px 26px; transform-origin: 50% 0;
                            animation: z18-evt-ondea 4.8s cubic-bezier(.45, 0, .55, 1) infinite alternate; }
        @keyframes z18-evt-ondea { from { transform: skewX(-1.4deg); } to { transform: skewX(1.4deg); } }
        /* Confeti de tres formas (rectángulo, círculo, triángulo): cae por la zona del logo y se desvía hacia un lado */
        .z18-evt-conf { position: absolute; left: var(--x); top: 0; width: .42rem; height: .8rem; background: rgb(var(--k)); opacity: 0; animation: z18-evt-confeti var(--t) linear infinite; animation-delay: var(--w); }
        .z18-evt-conf-1 { width: .55rem; height: .55rem; border-radius: 50%; }
        .z18-evt-conf-2 { width: .62rem; height: .54rem; clip-path: polygon(50% 0, 100% 100%, 0 100%); }
        @keyframes z18-evt-confeti { 0% { transform: translate(0, -1rem) rotate(0deg); opacity: 0; } 8% { opacity: 1; } 90% { opacity: 1; } 100% { transform: translate(var(--sx), 15rem) rotate(var(--r)); opacity: 0; } }
        /* Serpentinas colgando de los costados */
        .z18-evt-serp { position: absolute; top: -.3rem; width: 4.32rem; height: 11rem; fill: none; stroke-width: 3.2; stroke-linecap: round; transform-origin: 50% 0; animation: z18-evt-vaiven 3.8s cubic-bezier(.42, 0, .58, 1) infinite alternate;
                        -webkit-mask-image: linear-gradient(#000 52%, transparent 96%); mask-image: linear-gradient(#000 52%, transparent 96%); }      /* la cinta se desvanece al final: sin corte recto */
        .z18-evt-serp-izq { left: clamp(-.4rem, calc(50% - 16.5rem), 40vw); }
        .z18-evt-serp-der { right: clamp(-.4rem, calc(50% - 16.5rem), 40vw); animation-delay: -1.9s; }
        .z18-evt-serp path:nth-child(1) { stroke: rgb(var(--tm-b, 255 60 170)); }
        .z18-evt-serp path:nth-child(2) { stroke: rgb(var(--tm-a, 255 224 64)); }
        .z18-evt-serp path:nth-child(3) { stroke: rgb(var(--tm-c, 60 230 130)); }
        @keyframes z18-evt-vaiven { from { transform: rotate(-3deg); } to { transform: rotate(3deg); } }
        /* El logo baila: se mece de lado a lado al ritmo del tambor */
        .z18-evt-marco { animation: z18-evt-baila 2.4s cubic-bezier(.45, 0, .55, 1) infinite alternate; }
        @keyframes z18-evt-baila { from { transform: rotate(-1.8deg) translateY(.12rem); } to { transform: rotate(1.8deg) translateY(-.25rem); } }
        @media (prefers-reduced-motion: reduce) { .z18-evt-marco, .z18-evt-foco, .z18-evt-banderas, .z18-evt-serp { animation: none; } .z18-evt-conf { animation: none; opacity: .9; transform: translateY(var(--y)) rotate(var(--r)); } }
      `,
      js(ctx) {
        reiniciarAzar();
        const COLORES = ['var(--tm-a, 255 224 64)', 'var(--tm-b, 255 60 170)', 'var(--tm-c, 60 230 130)', 'var(--z-gold, 90 224 255)'];
        let conf = '';
        for (let i = 0; i < 28; i++) {
          conf += '<i class="z18-evt-conf z18-evt-conf-' + (i % 3) + '" style="' + estilo(['--x', (azar() * 100).toFixed(1) + '%'], ['--k', COLORES[i % COLORES.length]], ['--t', (6 + azar() * 5).toFixed(1) + 's'],
            ['--w', '-' + (azar() * 10).toFixed(1) + 's'], ['--r', Math.round(240 + azar() * 520) + 'deg'], ['--sx', ((azar() - .5) * 5).toFixed(1) + 'rem'], ['--y', (1 + azar() * 11).toFixed(1) + 'rem']) + '"></i>';
        }
        const serp = (lado, esp) => {                    // una serpentina: tres cintas onduladas (la derecha es la espejada de la izquierda)
          const x = v => esp ? 60 - v : v;
          const cinta = dx => 'M' + x(12 + dx) + ' 0C' + x(44 + dx) + ' 16 ' + x(2 + dx) + ' 34 ' + x(34 + dx) + ' 54S' + x(52 + dx) + ' 96 ' + x(18 + dx) + ' 116S' + x(4 + dx) + ' 152 ' + x(30 + dx) + ' 172';
          return '<svg class="z18-evt-serp z18-evt-serp-' + lado + '" viewBox="-6 0 72 176" focusable="false" aria-hidden="true">'
            + '<path d="' + cinta(0) + '"/><path d="' + cinta(7) + '" transform="translate(0 8)"/><path d="' + cinta(-6) + '" transform="translate(0 15)"/></svg>';
        };
        // sobre el logo: la máscara, el borde de los dos tambores, la cinta de abajo y las cintas de confeti de las esquinas
        const SOBRE = [[50, 19, 1.1, 5.2, -.8], [14, 37, .9, 6, -2.9], [88, 37, .9, 5.4, -4.2], [28, 93, .9, 6.3, -1.5], [76, 93, .9, 5.7, -3.6], [4, 12, .8, 6.6, -5], [94, 10, .8, 4.9, -2.4]].map(d => destello(...d)).join('');
        return armarCapa(ctx, 'carnaval', '<div class="z18-evt-cielo"></div>' + zona('<i class="z18-evt-foco z18-evt-foco-izq"></i><i class="z18-evt-foco z18-evt-foco-der"></i>' + conf + serp('izq', false) + serp('der', true), true)
          + '<div class="z18-evt-banderas"></div>', { sobre: SOBRE, pop: COLORES });
      }
    }

  };

  /* ───────────────────────────── SONIDO Y VISITANTES DE LA TEMPORADA ─────────────────────────────
     Lo que se OYE y lo que PASA POR LA PÁGINA en cada tema (Navidad incluida). Es una capa aparte del decorado de la cabecera: sigue al atributo html[data-evento] (la señal de que el tema está puesto),
     así que no toca las entradas de Navidad ni de Neón del registro. Se arma solo si hoy hay un evento con entrada en EVENTS y, cuando el tema se apaga (interruptor general, «Mi cuenta» o
     Z18Events.apagar()), se deshace por completo: botón, fila de «Mi cuenta», oyentes, visitantes y audio.
     · SONIDO: apagado de fábrica. Cada cliente lo prende con el botón 🔊 (abajo a la izquierda) o con «Sonido del tema» en «Mi cuenta», y su elección queda guardada en su aparato (localStorage z18_sonido).
       Se sintetiza en el aparato (Web Audio): no hay archivos de audio que subir. Suena sincronizado con lo que se ve (estallidos, olas, tambores…) solo mientras se ve la cabecera, y con lo que el cliente toca
       (agregar al carrito, el logo). El navegador exige un toque antes de dejar sonar: si el sonido quedó prendido de otra visita, el primer toque lo destraba. En un iPhone en modo silencio no suena.
     · VISITANTES: cada tanto pasa alguien famoso del tema por la página (Papá Noel en su trineo, una bengala que escribe el año, la estrella de Belén, una pelota de playa, la comparsa).
     · AL TOCAR: «Agregar al carrito» hace volar el emoji del tema hasta el carrito y el logo da un pequeño show.
     · Consola: Z18Sonido (encendido, listo, encender, apagar, tocar, renderizar, bitacora) y Z18Visitas (lanzar, cancelar, activa).
     Con «reducir movimiento» activado en el aparato no hay vuelos, visitantes ni partículas (el sonido, que el cliente prende a propósito, sí queda disponible). */
  if (typeof activeEvent === 'string' && Object.prototype.hasOwnProperty.call(EVENTS, activeEvent)) (() => {
    /* ── 1 · MOTOR DE SONIDO ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
       Todo se sintetiza en el aparato con Web Audio (osciladores y ruido filtrado): no hay archivos de audio. Cada sonido es una lista de «voces» (ver las recetas más abajo):
         tono  { t: cuándo (s), d: cuánto dura (s), g: volumen 0…1, w: forma de onda, f: Hz, f2: Hz final (barrido), b: ataque (s), v: [Hz, profundidad Hz] vibrato, pan, pan2 }
         ruido { r: 1, … }  ó  { buf: 'crepitar', … }  (chasquidos sueltos: bengalas y chispas)
         común { q: [tipo, Hz, Q, Hz final] filtro, am: [Hz, profundidad] trémolo }
       La misma lista suena en vivo (AudioContext) y se puede «renderizar» sin altavoz (OfflineAudioContext) para medirla: Z18Sonido.renderizar(). */
    const K = activeEvent;                                                // el evento de hoy: 'navidad', 'anionuevo'…
    const raiz = document.documentElement;
    const CLAVE_SONIDO = 'z18_sonido';                                    // localStorage: '1' si ESTE cliente prendió el sonido (de fábrica está apagado)
    const AC = window.AudioContext || window.webkitAudioContext;
    const leer = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
    const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento: vale solo para esta visita */ } };
    const entre = (a, b, n) => Math.max(a, Math.min(b, n));
    const hz = m => 440 * Math.pow(2, (m - 69) / 12);                     // nota MIDI → Hz (69 = La 440)
    const rnd = (a, b) => a + Math.random() * (b - a);
    const uno = lista => lista[Math.floor(Math.random() * lista.length)];
    const eventoOn = () => raiz.getAttribute('data-evento') === K;       // la señal de que el tema está puesto (la misma de la que cuelga todo el tema)
    const prng = (s0) => { let s = s0 || 0x2f6e2b1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; }; };   // azar repetible (xorshift)

    const buffers = new WeakMap();                                        // por contexto de audio: { ruido, crepitar }
    const buffersDe = ac => {
      let b = buffers.get(ac);
      if (b) return b;
      const sr = ac.sampleRate, r = prng();
      const ruido = ac.createBuffer(1, sr * 2, sr), d = ruido.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = r() * 2 - 1;
      const crepitar = ac.createBuffer(1, sr * 4, sr), c = crepitar.getChannelData(0), r2 = prng(77);    // chasquidos: unos 55 por segundo, casi todos suaves
      for (let i = 0; i < c.length;) {
        i += Math.max(1, Math.floor(-Math.log(1 - r2() * .999) / 55 * sr));
        const amp = Math.pow(r2(), 2.2), largo = Math.floor(sr * (.0015 + r2() * .003));
        for (let j = 0; j < largo && i + j < c.length; j++) c[i + j] += (r2() * 2 - 1) * amp * Math.exp(-j / (largo * .35));
      }
      b = { ruido, crepitar };
      buffers.set(ac, b);
      return b;
    };

    const TOPE_VOCES = (EVENTS[K] && EVENTS[K].voces) || 44;              // cuántas voces pueden sonar a la vez (cada entrada del registro puede pedir más con «voces»)
    let activas = 0;                                                      // voces sonando ahora (tope: nunca se apilan sin límite)
    const sonarVoz = (ac, destino, v, t0, escala) => {
      const ini = t0 + (v.t || 0), dur = entre(.015, 12, v.d || .1), pico = entre(0, 1, (v.g == null ? .2 : v.g) * escala), fin = ini + dur;
      if (!(pico > .0002)) return;
      let fuente;
      if (v.r || v.buf) {
        fuente = ac.createBufferSource();
        fuente.buffer = buffersDe(ac)[v.buf || 'ruido'];
        fuente.loop = true;
        fuente.start(ini, ((v.off == null ? (v.t || 0) * .37 : v.off) % 1) * fuente.buffer.duration * .9);          // cada golpe de ruido arranca en un punto distinto (siempre el mismo para la misma voz)
        fuente.stop(fin + .05);
      } else {
        fuente = ac.createOscillator();
        fuente.type = v.w || 'sine';
        fuente.frequency.setValueAtTime(entre(20, 18000, v.f || 440), ini);
        if (v.f2) fuente.frequency.exponentialRampToValueAtTime(entre(20, 18000, v.f2), fin);
        if (v.v) {                                                        // vibrato
          const lfo = ac.createOscillator(), lg = ac.createGain();
          lfo.frequency.value = v.v[0]; lg.gain.value = v.v[1];
          lfo.connect(lg); lg.connect(fuente.frequency); lfo.start(ini); lfo.stop(fin + .05);
        }
        fuente.start(ini); fuente.stop(fin + .05);
      }
      let nodo = fuente;
      if (v.q) {
        const fl = ac.createBiquadFilter();
        fl.type = v.q[0];
        fl.frequency.setValueAtTime(entre(20, 18000, v.q[1]), ini);
        if (v.q[3]) fl.frequency.exponentialRampToValueAtTime(entre(20, 18000, v.q[3]), fin);
        fl.Q.value = v.q[2] || 1;
        nodo.connect(fl); nodo = fl;
      }
      const g = ac.createGain();                                          // la envolvente: sube rápido y cae exponencial (nunca se apunta a 0: .0001)
      g.gain.setValueAtTime(.0001, ini);
      g.gain.linearRampToValueAtTime(pico, ini + entre(.001, dur * .8, v.b == null ? .004 : v.b));
      g.gain.exponentialRampToValueAtTime(.0001, fin);
      nodo.connect(g); nodo = g;
      if (v.am) {                                                         // trémolo: aplausos, zumbido de neón…
        const m = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain(), prof = entre(0, 1, v.am[1]);
        m.gain.value = 1 - prof / 2; lfo.frequency.value = v.am[0]; lg.gain.value = prof / 2;
        lfo.connect(lg); lg.connect(m.gain); lfo.start(ini); lfo.stop(fin + .05);
        nodo.connect(m); nodo = m;
      }
      if ((v.pan || v.pan2 != null) && ac.createStereoPanner) {
        const p = ac.createStereoPanner();
        p.pan.setValueAtTime(entre(-1, 1, v.pan || 0), ini);
        if (v.pan2 != null) p.pan.linearRampToValueAtTime(entre(-1, 1, v.pan2), fin);
        nodo.connect(p); nodo = p;
      }
      nodo.connect(destino);
      activas++;
      fuente.onended = () => { activas--; try { nodo.disconnect(); } catch (e) { /* ya está suelto */ } };
    };
    const programar = (ac, destino, voces, t0, escala) => voces.forEach(v => { try { sonarVoz(ac, destino, v, t0, escala); } catch (e) { /* una voz mala no corta a las demás */ } });
    const cadena = ac => {                                                // volumen general → compresor (nunca satura aunque se apilen varias voces) → altavoz
      const m = ac.createGain(), c = ac.createDynamicsCompressor();
      m.gain.value = .9;
      c.threshold.value = -16; c.knee.value = 12; c.ratio.value = 5; c.attack.value = .004; c.release.value = .18;
      m.connect(c); c.connect(ac.destination);
      return m;
    };
    const medir = (buf, voces) => {                                       // lo que se mide de un sonido renderizado sin altavoz
      let pico = 0, suma = 0, n = 0, nan = 0, ultima = 0, cola = 0, dc = 0;
      const colaDesde = buf.length - Math.floor(buf.sampleRate * .12);
      for (let c = 0; c < buf.numberOfChannels; c++) {
        const d = buf.getChannelData(c);
        for (let i = 0; i < d.length; i++) {
          const x = d[i];
          if (x !== x || x === Infinity || x === -Infinity) { nan++; continue; }
          const a = Math.abs(x);
          if (a > pico) pico = a;
          if (a > .002) ultima = Math.max(ultima, i);
          suma += x * x; n++; dc += x;
          if (i >= colaDesde) cola += x * x;
        }
      }
      const nc = buf.numberOfChannels, ncola = Math.max(1, (buf.length - colaDesde) * nc), r4 = v => Math.round(v * 10000) / 10000;
      return { voces, seg: r4(buf.duration), pico: r4(pico), rms: r4(Math.sqrt(suma / Math.max(1, n))), dur: r4(ultima / buf.sampleRate), cola: r4(Math.sqrt(cola / ncola)), nan, dc: r4(dc / Math.max(1, n)) };
    };

    /* ── el estado del sonido ── */
    let ac = null, maestro = null;
    let quiere = leer(CLAVE_SONIDO) === '1';                              // el cliente lo prendió (queda guardado en su aparato)
    const bitacora = [], descartes = {}, ultimo = {};
    const ESPERA = { estallido: 190, lanzar: 420, destello: 650, fugaz: 1500, ola: 4000, gaviota: 6000, campana: 1700, cascabeles: 380, rebote: 120, pulso: 1800, ritmo: 1900, nota: 1700 };   // ms mínimos entre dos sonidos del mismo tipo
    const IMPORTANTES = { brindis: 1, activar: 1, tic: 1 };               // lo que no puede faltar nunca (el brindis de medianoche, los «tic» de la cuenta regresiva, el «listo» al prender el sonido) no se descarta por el tope de voces
    const listo = () => !!ac && ac.state === 'running';
    const contar = m => { descartes[m] = (descartes[m] || 0) + 1; };
    const cabeceraVisible = () => { const h = document.querySelector('header'); if (!h) return true; const r = h.getBoundingClientRect(); return r.bottom > 70 && r.top < innerHeight; };
    let sincronizarUI = () => {};                                         // lo define la parte de la pantalla (botón y fila de «Mi cuenta»)

    const crearContexto = () => {                                         // SOLO se llama desde un gesto del cliente (toque, clic, tecla): si no, el navegador lo bloquea y avisa en la consola
      if (ac || !AC) return ac;
      try { ac = new AC({ latencyHint: 'interactive' }); } catch (e) { try { ac = new AC(); } catch (e2) { ac = null; return null; } }
      maestro = cadena(ac);
      ac.onstatechange = () => { if (quiere && ac && ac.state !== 'running' && !document.hidden) armarDesbloqueo(); sincronizarUI(); };
      return ac;
    };
    const reanudar = () => {
      if (!ac) return Promise.resolve(false);
      try { const s = ac.createBufferSource(); s.buffer = ac.createBuffer(1, 1, 22050); s.connect(ac.destination); s.start(0); } catch (e) { /* un instante de silencio dentro del gesto: así iOS destraba la salida */ }
      let p;
      try { p = ac.resume(); } catch (e) { return Promise.resolve(false); }
      return Promise.resolve(p).then(() => ac.state === 'running', () => false);
    };
    /* Con el sonido ya prendido de una visita anterior, el navegador no deja sonar nada hasta que el cliente toca algo: el primer toque crea y destraba el audio. */
    const GESTOS = ['pointerup', 'touchend', 'mouseup', 'keydown', 'click'];
    let armado = false;
    const alGesto = () => {
      if (!quiere || !eventoOn()) { quitarDesbloqueo(); return; }
      crearContexto();
      reanudar().then(ok => { if (ok) quitarDesbloqueo(); sincronizarUI(); });
    };
    const armarDesbloqueo = () => { if (armado || !AC) return; armado = true; GESTOS.forEach(n => document.addEventListener(n, alGesto, { capture: true, passive: true })); };
    const quitarDesbloqueo = () => { if (!armado) return; armado = false; GESTOS.forEach(n => document.removeEventListener(n, alGesto, true)); };

    const tocar = (tipo, o) => {
      o = o || {};
      const rec = (SONIDOS[K] && SONIDOS[K][tipo]) || COMUNES[tipo];
      if (!rec || !quiere || !eventoOn() || !listo() || document.hidden) return false;
      if (o.ambiente && !cabeceraVisible()) { contar('lejos'); return false; }                       // lo que suena «de fondo» solo suena mientras se ve la cabecera
      const ahora = performance.now();
      if (ESPERA[tipo] && ahora - (ultimo[tipo] || -1e9) < ESPERA[tipo]) { contar('espera'); return false; }
      if (activas > TOPE_VOCES && !IMPORTANTES[tipo]) { contar('voces'); return false; }
      ultimo[tipo] = ahora;
      const voces = rec(o, Math.random);
      programar(ac, maestro, voces, ac.currentTime + (o.en || 0) + .012, o.vol == null ? 1 : o.vol);
      bitacora.push({ t: Math.round(ahora), tipo, pan: o.pan == null ? 0 : Math.round(o.pan * 100) / 100, n: voces.length });
      if (bitacora.length > 300) bitacora.splice(0, 100);
      return true;
    };
    const renderizar = (tipo, o, seg) => {                                // un sonido «tocado» sin altavoz y medido (para las pruebas): pico, volumen, duración, cola…
      const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      const rec = (SONIDOS[K] && SONIDOS[K][tipo]) || COMUNES[tipo];
      if (!OC || !rec) return Promise.reject(new Error(!rec ? 'sonido desconocido: ' + tipo : 'este navegador no renderiza audio'));
      o = o || {};
      const voces = rec(o, prng(5)), sr = 44100;
      const largo = seg || Math.min(14, Math.max.apply(null, voces.map(v => (v.t || 0) + (v.d || .1))) + .4);
      const oc = new OC(2, Math.ceil(sr * largo), sr);
      programar(oc, cadena(oc), voces, .01, o.vol == null ? 1 : o.vol);
      return oc.startRendering().then(buf => { const m = medir(buf, voces.length); if (o.pcm) m.canales = [buf.getChannelData(0), buf.getChannelData(1)]; m.tipo = tipo; m.evento = K; return m; });
    };

    /* ── 2 · LAS RECETAS: qué suena en cada tema ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
       Cada receta es una función (o, R) → lista de voces. `o` trae lo que cambia de un sonido a otro (pan, distancia, forma del fuego…) y R es el azar (Math.random al sonar; fijo al medir).
       Los volúmenes están pensados para que lo que «responde» a un toque (agregar, logo) suene más que lo que «ambienta» (olas, tambores de fondo, estallidos lejanos). */
    const unir = (...p) => [].concat(...p);
    const desde = (t, voces) => voces.map(v => Object.assign({}, v, { t: (v.t || 0) + t }));       // la misma lista, corrida t segundos
    const tono = (t, f, d, g, o) => Object.assign({ t, f, d, g }, o);
    const ruido = (t, d, g, q, o) => Object.assign({ t, d, g, r: 1, q }, o);
    const crepitar = (t, d, g, q, o) => Object.assign({ t, d, g, buf: 'crepitar', q }, o);
    const campana = (t, f, d, g, o) => [[1, 1, 1], [2.76, .5, .55], [5.4, .25, .33], [8.93, .12, .2]].map(([r, a, k]) => tono(t, f * r, d * k + .05, g * a, Object.assign({ b: .002 }, o)));   // campana: parciales inexactos; los agudos se apagan primero
    const vidrio = (t, f, d, g, o) => [[1, 1, 1], [2.32, .6, .5], [4.25, .35, .3], [6.63, .2, .18]].map(([r, a, k]) => tono(t, f * r, d * k + .04, g * a, Object.assign({ b: .001 }, o)));       // copa de vidrio al chocar
    const PENTA = [72, 74, 76, 79, 81, 84, 86, 88];                                                    // pentatónica de Do (MIDI): Do5 Re5 Mi5 Sol5 La5 Do6 Re6 Mi6
    const ORIENTAL = [74, 75, 78, 79, 81, 82, 84, 86, 87, 90, 91, 93];                                  // Re «frigio dominante» (el aire oriental de los Reyes Magos): Re Mib Fa# Sol La Sib Do + octava
    const pick = (R, lista) => lista[Math.floor(R() * lista.length)];

    /* Año Nuevo: fuegos artificiales (silbido que sube + estallido + chispitas), copas, corcho y campanadas de medianoche */
    const lanzar = o => { const d = o.dur || .9, e = 1 - .6 * (o.dist || 0); return [tono(0, 650, d, .07 * e, { f2: 2500, b: d * .5, pan: o.pan, q: ['lowpass', 5200, .7] }), ruido(0, d, .04 * e, ['bandpass', 3200, .9, 6200], { b: d * .6, pan: o.pan })]; };
    const estallido = (o, R) => {
      const dist = o.dist || 0, e = 1 - .62 * dist, pan = o.pan || 0, tipo = o.tipo || 'peonia', n = { peonia: 9, anillo: 6, sauce: 15, palmera: 10 }[tipo] || 8;
      const v = [
        tono(0, 150, .4, .5 * e, { f2: 42, b: .002, pan }),                                              // el «bum»
        tono(0, 68, .55, .24 * e, { f2: 36, b: .004, pan }),
        ruido(0, .24, .38 * e, ['highpass', 1700 - 700 * dist, .7], { b: .001, pan }),                    // el chasquido
        ruido(0, .09, .26 * e, ['bandpass', 5200 - 2400 * dist, 1.2], { b: .0008, pan }),
        crepitar(.1, .35 + n * .045, .2 * e, ['highpass', 3000, .7], { pan, off: R() })                  // las chispitas que caen
      ];
      if (tipo === 'anillo') v.push(tono(.02, 1250, .4, .07 * e, { f2: 850, pan }));
      if (tipo === 'sauce') v.push(tono(.12, 3300, 1, .035 * e, { f2: 1100, w: 'triangle', pan }));
      if (tipo === 'palmera') v.push(tono(.05, 2400, .35, .05 * e, { f2: 4800, pan }));
      return v;
    };
    const corcho = (t, g) => [tono(t, 230, .14, .5 * g, { f2: 70, b: .002 }), ruido(t, .1, .42 * g, ['bandpass', 900, 1.1, 380], { b: .001 }), ruido(t + .03, 1.3, .07 * g, ['highpass', 4800, .6], { b: .05 })];   // «¡pop!» y la espuma

    /* Navidad: cascabeles de trineo, carillón y la voz de Papá Noel */
    const cascabeles = (R, n, span, g, pan) => {
      const v = [];
      for (let i = 0; i < n; i++) {
        const t = R() * span, f = pick(R, [2637, 3136, 3520, 4186]);
        v.push(tono(t, f, .24, g, { b: .001, pan }), tono(t, f * 2.41, .12, g * .4, { b: .001, pan }), ruido(t, .05, g * .5, ['bandpass', 6800, 2.2], { b: .0008, pan }));
      }
      return v;
    };
    const jo = (t, f0, g, pan) => {                                    // una sílaba «jo» grave: una fuente en diente de sierra (la voz) pasada por los filtros de la vocal «o» (500, 900 y 2500 Hz)
      const base = { w: 'sawtooth', f: f0, f2: f0 * .8, d: .3, b: .03, v: [5.5, f0 * .02], pan };
      return [Object.assign({ t: t + .04, g: g * 1.1, q: ['bandpass', 480, 6] }, base), Object.assign({ t: t + .04, g: g * .7, q: ['bandpass', 900, 8] }, base),
              Object.assign({ t: t + .04, g: g * .3, q: ['bandpass', 2500, 9] }, base), ruido(t, .08, g * .1, ['bandpass', 1500, 1.2], { pan, b: .012 })];
    };
    const jojojo = (g, pan) => unir(jo(0, 125, g, pan), jo(.36, 112, g * .95, pan), jo(.72, 100, g * .9, pan));    // «¡Jo, jo, jo!»

    /* Carnaval: tambores (piano, repique y chico), palo, pito y platillo */
    const TAMBOR = { piano: [135, 62, .3, .55, 450, 1.2, .25], repique: [235, 118, .2, .42, 1300, 1.4, .22], chico: [390, 215, .14, .32, 2100, 1.5, .2] };   // [Hz, Hz final, dura, volumen, ruido (Hz, Q), volumen del ruido]
    const tambor = (t, tipo, g, pan) => { const D = TAMBOR[tipo]; return [tono(t, D[0], D[2], D[3] * g, { f2: D[1], b: .002, pan }), ruido(t, D[2] * .35, D[6] * g, ['bandpass', D[4], D[5]], { b: .001, pan })]; };
    const pito = (t, d, g) => [tono(t, 2900, d, g, { w: 'square', v: [32, 170], q: ['bandpass', 2900, 3], b: .01 })];

    /* Nochebuena: caja de música, «Noche de paz» (Gruber, 1818: dominio público) y las doce campanadas de medianoche */
    const cajita = (t, m, d, g, o) => [[1, 1, 1], [3.01, .2, .32], [5.93, .07, .16]].map(([r, a, k]) => tono(t, hz(m) * r, d * k + .05, g * a, Object.assign({ b: .002 }, o)));      // una nota de caja de música: el parcial agudo se apaga primero
    const NOCHE_DE_PAZ = [[67, 0, 1.5], [69, 1.5, .5], [67, 2, 1], [64, 3, 3], [67, 6, 1.5], [69, 7.5, .5], [67, 8, 1], [64, 9, 3], [74, 12, 2], [74, 14, 1], [71, 15, 3], [72, 18, 2], [72, 20, 1], [67, 21, 3],
      [69, 24, 2], [69, 26, 1], [72, 27, 1.5], [71, 28.5, .5], [69, 29, 1], [67, 30, 1.5], [69, 31.5, .5], [67, 32, 1], [64, 33, 3]];      // [nota MIDI, cuándo (corcheas), cuánto dura (corcheas)]: los seis primeros compases, en 6/8 y en Do
    const BAJOS_NOCHE = [48, 48, 43, 48, 53, 48];                                                       // la nota grave de cada compás (Do, Do, Sol, Do, Fa, Do)
    const villancico = (corchea, g, pan) => unir(
      ...NOCHE_DE_PAZ.map(([m, c, d]) => cajita(c * corchea, m, Math.min(2.4, d * corchea * 1.6 + .5), g, { pan })),
      ...BAJOS_NOCHE.map((m, i) => [tono(i * 6 * corchea, hz(m), 6 * corchea * .95, g * .38, { b: .08, q: ['lowpass', 700, .7], pan })]));
    const campanadas = (n, t0, sep, f, g) => unir(...Array.from({ length: n }, (_, i) => campana(t0 + i * sep, f, 2.6, g * (1 - i * .01), { pan: i % 2 ? .12 : -.12 })));   // n golpes de campana grave, uno cada «sep» segundos

    /* Navidad nueva: celesta, «Jingle Bells» (J. Pierpont, 1857: dominio público) en celesta con bajo «oom-pah», el motorcito de la moto y su bocina */
    const celesta = (t, m, d, g, o) => [[1, 1, 1], [2.76, .17, .3]].map(([r, a, k]) => tono(t, hz(m) * r, d * k + .05, g * a, Object.assign({ b: .002 }, o)));      // una nota de celesta: un tono limpio con un «tin» metálico que se apaga enseguida
    const JINGLE = [[76, 0, 1], [76, 1, 1], [76, 2, 2], [76, 4, 1], [76, 5, 1], [76, 6, 2], [76, 8, 1], [79, 9, 1], [72, 10, 1.5], [74, 11.5, .5], [76, 12, 4],
      [77, 16, 1], [77, 17, 1], [77, 18, 1.5], [77, 19.5, .5], [77, 20, 1], [76, 21, 1], [76, 22, 1], [76, 23, .5], [76, 23.5, .5], [79, 24, 1], [79, 25, 1], [77, 26, 1], [74, 27, 1], [72, 28, 4]];      // [nota MIDI, cuándo (negras), cuánto dura (negras)]: ocho compases en 4/4 y en Do
    const ACORDES = { C: [48, 55, [64, 67]], G: [43, 50, [62, 67]], F: [41, 48, [65, 69]] };                  // por acorde: la nota grave, su quinta y las dos notas del «pah»
    const ARMONIA = 'CCCCCGCCFFCCGGCC';                                                                         // un acorde cada dos tiempos (16 medios compases)
    const jingle = (frase, negra, g, pan) => {                                                                  // frase = 0…3 (dos compases cada una) o nada = los ocho compases de una vez; el tiempo 0 es el comienzo de la frase
      const a = frase == null ? 0 : frase * 8, b = frase == null ? 32 : a + 8, v = [];
      JINGLE.forEach(([m, c, d]) => { if (c >= a && c < b) v.push(...celesta((c - a) * negra, m, Math.min(1.6, d * negra * 1.4 + .35), g, { pan })); });
      for (let j = a / 2; j < b / 2; j++) {
        const [grave, quinta, pah] = ACORDES[ARMONIA[j]], t = (j * 2 - a) * negra;
        v.push(tono(t, hz(j % 2 ? quinta : grave), negra * 1.3, g * .55, { w: 'triangle', b: .01, q: ['lowpass', 600, .7], pan }));                                  // «oom»: el bajo
        pah.forEach(m => v.push(tono(t + negra, hz(m), negra * .9, g * .12, { w: 'triangle', b: .006, q: ['lowpass', 1800, .7], pan })));                          // «pah»: el acorde
      }
      return v;
    };
    const bocinazo = (t, g, pan) => [740, 932].map(f => tono(t, f, .15, g, { w: 'square', q: ['bandpass', 1400, 1.1], b: .004, pan }));                              // un «¡pip!» de bocina: dos notas a la vez

    const COMUNES = {
      /* la cuenta regresiva (Año Nuevo y Reyes): tic, tac y, en el último segundo, una campana */
      tic: o => unir([tono(0, o.tac ? 1250 : 1750, .06, .24, { w: 'square', q: ['bandpass', o.tac ? 1250 : 1750, 5], b: .001 }), ruido(0, .025, .16, ['highpass', 3200, .7], { b: .0008 })], o.final ? campana(0, hz(84), .7, .2) : []),
      /* medianoche (Año Nuevo): corcho, espuma, copas, tres campanadas y aplausos */
      brindis: () => unir(corcho(0, 1), vidrio(.28, hz(88), .5, .2, { pan: -.2 }), vidrio(.36, hz(92), .5, .17, { pan: .25 }),
        campana(.55, hz(55), 2.2, .17), campana(1.35, hz(55), 2.2, .15), campana(2.15, hz(55), 2.6, .13),
        [ruido(.7, 3.2, .1, ['bandpass', 2300, .6], { b: .5, am: [11, .5] })], vidrio(1.2, hz(96), .8, .1), vidrio(1.45, hz(100), .8, .09))
    };

    const SONIDOS = {
      navidad: {
        activar: (o, R) => unir(cascabeles(R, 7, .3, .09), campana(.12, hz(88), .6, .09)),
        agregar: (o, R) => unir(cascabeles(R, 6, .2, .1, o.pan), campana(.1, hz(88), .5, .08, { pan: o.pan })),
        llega: () => campana(0, hz(91), .4, .1),
        logo: (o, R) => unir(cascabeles(R, 16, 1, .09), [72, 76, 79, 84, 88].map((m, i) => campana(i * .11, hz(m + 12), .7, .09)).reduce((a, b) => a.concat(b), [])),
        nota: (o, R) => campana(0, hz(pick(R, PENTA) + 12), 1.3, .05, { pan: o.pan }),                    // carillón: una campanita suelta cuando asoma un copo
        cascabeles: (o, R) => cascabeles(R, 5, .3, .06, o.pan),                                             // el trineo, mientras pasa
        jojojo: o => jojojo(1, o.pan),
        regalo: (o, R) => unir(campana(0, hz(96), .5, .09, { pan: o.pan }), campana(.09, hz(103), .5, .07, { pan: o.pan }), cascabeles(R, 4, .25, .07, o.pan))
      },
      estreno: {
        activar: () => SONIDOS.estreno.agregar(),
        agregar: () => [tono(0, 2400, .22, .22, { w: 'sawtooth', f2: 140, q: ['bandpass', 1800, 2.5, 300], b: .002 }), ruido(0, .1, .14, ['highpass', 4000, .8], { am: [60, .8] }), tono(.05, 1200, .1, .06, { w: 'square', f2: 300 })],   // «zap» de neón
        llega: () => [tono(0, 880, .08, .1, { w: 'square', f2: 1320 })],
        logo: o => unir([tono(0, 100, .8, .14, { w: 'sawtooth', q: ['lowpass', 900, 1], am: [9, .6] })], desde(.12, SONIDOS.estreno.agregar()), desde(.34, SONIDOS.estreno.agregar()), desde(.56, SONIDOS.estreno.agregar())),
        pulso: o => [tono(0, 55, .5, .16, { w: 'sawtooth', f2: 50, q: ['lowpass', 220, 1.2], b: .01, pan: o.pan })]
      },
      anionuevo: {
        activar: () => unir(vidrio(0, hz(88), .5, .22), vidrio(.09, hz(91), .5, .2), vidrio(.18, hz(95), .7, .16)),
        agregar: o => unir(vidrio(0, hz(88), .42, .24, { pan: o.pan }), vidrio(.075, hz(91), .38, .2, { pan: o.pan }), [tono(.1, 5200, .12, .05, { pan: o.pan })]),     // «¡clin!»: dos copas chocan
        llega: () => [tono(0, 1568, .22, .12, { b: .004 }), tono(0, 2349, .15, .06)],
        lanzar, estallido,
        logo: (o, R) => unir(lanzar({ dur: .6 }), desde(.6, estallido({ tipo: 'peonia' }, R)), desde(.75, vidrio(0, hz(100), .6, .08))),                  // un cohete que sale del logo
        destello: (o, R) => vidrio(0, hz(pick(R, [84, 88, 91, 96])), .3, .07, { pan: o.pan }),
        bengala: (o, R) => [crepitar(0, 4.2, .2, ['highpass', 2600, .7], { b: .15, off: R() }), ruido(0, 1.1, .05, ['bandpass', 2200, .8, 5200], { b: .5 }), ruido(1.3, 2.8, .015, ['highpass', 5200, .6], { b: .4 })]     // el chisporroteo de la bengala que escribe el año
      },
      reyes: {
        activar: () => unir(campana(0, hz(86), .5, .15), campana(.09, hz(90), .5, .13), campana(.18, hz(93), .7, .1)),
        agregar: o => unir(campana(0, hz(86), .45, .15, { pan: o.pan }), campana(.085, hz(90), .45, .13, { pan: o.pan }), campana(.17, hz(93), .6, .1, { pan: o.pan })),
        llega: () => campana(0, hz(98), .35, .08),
        logo: () => unir(...[78, 79, 81, 84, 86, 90, 93].map((m, i) => campana(i * .09, hz(m), .8, .11 + i * .008, { pan: -.3 + i * .1 })), [ruido(.1, 1.3, .05, ['highpass', 6500, .6], { b: .3 })]),
        fugaz: o => unir([tono(0, 3400, .55, .05, { f2: 1100, b: .02, pan: o.pan })], campana(.05, hz(98), .6, .06, { pan: o.pan }), campana(.2, hz(95), .6, .05, { pan: o.pan }), campana(.34, hz(91), .7, .04, { pan: o.pan })),
        destello: (o, R) => campana(0, hz(pick(R, ORIENTAL.slice(5))), .35, .065, { pan: o.pan }),
        brindis: () => unir(...[74, 78, 81, 86, 90, 93, 98].map((m, i) => campana(i * .12, hz(m), 1.2, .13, { pan: -.4 + i * .13 })), campana(.9, hz(62), 2.4, .14), campana(1.7, hz(62), 2.4, .12), [ruido(.2, 2.6, .05, ['highpass', 6000, .6], { b: .6 })]),     // fanfarria de campanas: llegó el día de Reyes
        cometa: (o, R) => unir([tono(0, 500, 2.4, .05, { f2: 2400, b: 1.2, q: ['lowpass', 4000, .7] }), ruido(0, 5.5, .02, ['highpass', 5500, .6], { b: 1.5 })], ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => campana(.3 + i * .6, hz(pick(R, ORIENTAL.slice(4))), .9, .05, { pan: -.7 + i * .2 })))
      },
      verano: {
        activar: () => unir(SONIDOS.verano.agregar({}), desde(.16, SONIDOS.verano.agregar({}))),
        agregar: o => [tono(0, 380, .1, .26, { f2: 1250, b: .003, pan: o.pan }), ruido(.01, .14, .12, ['bandpass', 2600, 1.2, 1200], { pan: o.pan })],                // una gota que cae al agua
        llega: () => [tono(0, 1200, .06, .12, { f2: 1900 })],
        ola: o => [ruido(0, 5, .1, ['lowpass', 450, .5, 1500], { b: 2.1, pan: o.pan }), ruido(1.3, 4.3, .05, ['highpass', 2500, .5], { b: 1.7, pan: o.pan })],     // el vaivén de una ola: sube, rompe y se retira
        gaviota: (o, R) => unir(...[0, .46, .98].map((t, i) => { const f = 1700 + R() * 250 - i * 120; return [tono(t, f, .24, .08, { f2: f * 1.45, w: 'triangle', v: [22, 55], q: ['bandpass', 2300, 1.4], b: .03, pan: o.pan, pan2: o.pan2 }), tono(t + .13, f * 1.45, .32, .07, { f2: f * .72, w: 'triangle', v: [18, 45], q: ['bandpass', 2000, 1.3], b: .02, pan: o.pan, pan2: o.pan2 })]; })),
        logo: (o, R) => unir(SONIDOS.verano.ola({}), desde(.3, SONIDOS.verano.gaviota({ pan: .2 }, R)), [ruido(0, .35, .15, ['bandpass', 2200, 1, 900])]),
        rebote: o => [tono(0, 300, .13, .34, { f2: 110, b: .002, pan: o.pan }), ruido(0, .05, .14, ['lowpass', 900, .8], { b: .001, pan: o.pan })],                    // la pelota de playa al pegar en la arena
        destello: (o, R) => [tono(0, hz(pick(R, [88, 91, 93, 96])), .3, .075, { w: 'triangle', pan: o.pan }), tono(0, hz(pick(R, [100, 103])), .15, .035, { pan: o.pan })]
      },
      carnaval: {
        activar: () => unir(tambor(0, 'repique', 1), tambor(.09, 'chico', .8), pito(.16, .2, .1)),
        agregar: o => unir(tambor(0, 'repique', 1, o.pan), tambor(.075, 'chico', .8, o.pan), pito(.14, .12, .1)),
        llega: () => tambor(0, 'chico', .6),
        logo: () => { const v = []; [0, .12, .22, .3, .37, .43, .48, .52, .56, .6].forEach((t, i) => v.push(...tambor(t, i % 2 ? 'chico' : 'repique', .55 + i * .03))); v.push(...tambor(.72, 'piano', 1), ruido(.72, 1.4, .2, ['highpass', 5200, .6], { b: .002 }), ...pito(.78, .5, .1)); return v; },   // redoble, golpe grave, platillo y pito
        ritmo: o => { const v = [], s = .3, p = o.pan || 0; [1, .45, .9, 0, 1, .45, .9, .6].forEach((g, i) => { if (g) v.push(...tambor(i * s, 'chico', g * .7, p)); }); [[0, 1], [3, .8], [4, .9], [7, .7]].forEach(([i, g]) => v.push(...tambor(i * s, 'piano', g * .7, p))); [[1.5, .8], [2.5, .9], [5.5, .8], [6.5, .7]].forEach(([i, g]) => v.push(...tambor(i * s, 'repique', g * .7, p))); return v; },   // un compás de 2,4 s (8 tiempos): chico seguido, piano grave y repique
        pito: o => pito(0, .5, .12),
        destello: (o, R) => campana(0, hz(pick(R, [96, 98, 100, 103])), .25, .06, { pan: o.pan })
      },
      nochebuena: {
        activar: () => unir(cajita(0, 84, .5, .2), cajita(.1, 88, .5, .18), cajita(.2, 91, .6, .16), campana(.3, hz(79), .6, .07)),
        agregar: (o, R) => unir(cajita(0, 91, .5, .2, { pan: o.pan }), cajita(.09, 96, .5, .17, { pan: o.pan }), cascabeles(R, 5, .2, .08, o.pan)),
        llega: () => cajita(0, 96, .4, .12),
        logo: (o, R) => unir(...[72, 76, 79, 84, 88, 91, 96].map((m, i) => cajita(i * .1, m, .9, .13, { pan: -.3 + i * .1 })), cascabeles(R, 10, .8, .07), campana(.75, hz(91), 1, .08)),      // un arpegio de caja de música que sube y cascabeles
        lanzar, estallido,                                                                                // los fuegos de la cabecera (los mismos de Año Nuevo)
        destello: (o, R) => cajita(0, pick(R, [91, 96, 98, 103]), .5, .06, { pan: o.pan }),
        cascabeles: (o, R) => cascabeles(R, 5, .3, .06, o.pan),                                           // el trineo, mientras pasa por la luna
        jojojo: o => jojojo(.85, o.pan),
        luna: o => unir([tono(0, 196, 3.4, .05, { f2: 392, b: 1.7, q: ['lowpass', 1500, .7], pan: o.pan }), tono(.1, 294, 3.2, .03, { f2: 588, b: 1.6, q: ['lowpass', 1800, .7], pan: o.pan }), ruido(0, 3.6, .016, ['highpass', 5200, .6], { b: 1.5, pan: o.pan })],
          cajita(1.3, 103, .9, .05, { pan: o.pan }), cajita(1.7, 107, .9, .04, { pan: o.pan })),           // la luna sale: un tono que sube y dos notas de cristal
        melodia: o => villancico(.24, .12, o.pan),                                                        // «Noche de paz» en caja de música (≈ 10 s), mientras Papá Noel cruza la luna
        /* la medianoche: doce campanadas, cinco fuegos (con su silbido) y aplausos, ≈ 11 s */
        brindis: (o, R) => {
          const tipos = ['peonia', 'anillo', 'sauce', 'peonia', 'palmera'], tiempos = [1.1, 2.9, 4.4, 5.9, 7.5], pans = [-.5, .45, -.2, .35, 0];
          return unir([ruido(0, 1.4, .05, ['highpass', 6000, .6], { b: .5 })], campanadas(12, .1, .64, hz(52), .15),
            ...tiempos.map((t, i) => unir(desde(t - .9, lanzar({ dur: .85, pan: pans[i] })), desde(t, estallido({ tipo: tipos[i], dist: i % 2 ? .3 : 0, pan: pans[i] }, R)))),
            [ruido(7.6, 3.4, .09, ['bandpass', 2300, .6], { b: .6, am: [11, .5] })], vidrio(8.3, hz(96), .8, .09), vidrio(8.55, hz(100), .8, .08));
        }
      },
      navidadnueva: {
        activar: (o, R) => unir(celesta(0, 84, .5, .2), celesta(.1, 88, .5, .18), celesta(.2, 91, .6, .16), celesta(.3, 96, .9, .14), cascabeles(R, 4, .4, .07)),
        agregar: (o, R) => unir(celesta(0, 91, .5, .2, { pan: o.pan }), celesta(.09, 96, .6, .17, { pan: o.pan }), cascabeles(R, 5, .2, .08, o.pan)),
        llega: () => celesta(0, 96, .4, .12),
        logo: (o, R) => unir(...[72, 76, 79, 84, 88, 91, 96].map((m, i) => celesta(i * .075, m, .9, .13, { pan: -.3 + i * .1 })),
          [76, 79, 84].map(m => tono(.5, hz(m), 1.5, .04, { w: 'triangle', b: .25, q: ['lowpass', 1400, .7] })), cascabeles(R, 6, .8, .07), campana(.55, hz(96), 1.2, .07)),      // una escala de celesta que sube, un acorde de fondo que se abre y cascabeles
        destello: (o, R) => celesta(0, pick(R, [91, 96, 98, 100, 103]), .5, .06, { pan: o.pan }),
        cascabeles: (o, R) => cascabeles(R, 3, .3, .06, o.pan),                                           // la moto, mientras pasa
        jojojo: o => jojojo(.85, o.pan),
        moto: o => [tono(0, 88, .4, .075, { w: 'sawtooth', f2: 76, q: ['lowpass', 520, 1], am: [24, .85], pan: o.pan, pan2: o.pan2 }), tono(0, 176, .4, .03, { w: 'square', f2: 150, q: ['lowpass', 700, 1], am: [24, .85], pan: o.pan, pan2: o.pan2 }),
          ruido(0, .4, .03, ['bandpass', 900, .8], { b: .02, pan: o.pan, pan2: o.pan2 })],                // un «¡brrp!» del escape: se repite mientras pasa
        bocina: o => unir(bocinazo(0, .09, o.pan), bocinazo(.21, .09, o.pan)),                            // «¡pip, pip!» al entrar
        regalo: (o, R) => unir(celesta(0, 88, .5, .13, { pan: o.pan }), celesta(.08, 91, .5, .12, { pan: o.pan }), celesta(.16, 96, .8, .11, { pan: o.pan }), cascabeles(R, 3, .25, .07, o.pan)),
        melodia: o => jingle(o.frase, .29, .11, o.pan)                                                    // «Jingle Bells» en celesta (≈ 9,3 s); la moto la pide de a dos compases, justo a tiempo (ver «santaMoto»)
      }
    };

    /* ── 3 · LO QUE SE VE: partículas, el vuelo al carrito, el show del logo, la cuenta regresiva y la medianoche ───────────────────────────────────────────────────────────────
       Todo vive en dos capas FIJAS que no reciben toques ni mueven nada de la página (cero CLS): #z18-fx (encima de todo, para lo breve) y #z18-visitas (debajo de los botones y paneles,
       para lo que pasa de lado a lado). Se animan con la API de animaciones del navegador (element.animate) y se limpian solas. Con «reducir movimiento» no se arma nada que se mueva. */
    const NOMBRE = (EVENTS[K] && EVENTS[K].nombre) || K;
    const PALETAS = { navidad: ['214 40 57', '255 200 69', '255 255 255', '60 170 90'], estreno: ['255 45 149', '56 224 255', '255 226 122', '165 47 212'] };     // las chispas de Navidad y Neón (los otros cuatro usan los colores de su tema)
    const paleta = () => (PALETA[K] && PALETA[K].length ? PALETA[K] : PALETAS[K] || COLORES_BASE);
    const VUELA = { navidad: '🎁', estreno: '🌴', anionuevo: '🥂', reyes: '⭐', verano: '🍦', carnaval: '🎊', nochebuena: '🎁', navidadnueva: '🎄' };     // lo que vuela al carrito al tocar «Agregar»
    const panEn = x => entre(-.85, .85, (x / Math.max(1, innerWidth) - .5) * 1.7);                     // de dónde viene el sonido: izquierda…derecha según la posición en pantalla
    const dentroDe = '[data-add]';

    const CSS_FX = `
      .z18-evt-fx { position: fixed; inset: 0; z-index: 130; pointer-events: none; overflow: hidden; }
      .z18-evt-visitas { position: fixed; inset: 0; z-index: 55; pointer-events: none; overflow: hidden; }
      .z18-evt-num { position: absolute; left: 0; right: 0; top: 20vh; text-align: center; opacity: 0; font: 400 clamp(5.5rem, 26vw, 10rem)/1 'Bebas Neue', sans-serif; letter-spacing: .02em;
                     color: rgb(var(--tm-a, 255 208 96)); text-shadow: 0 0 .3em rgb(var(--tm-a, 255 208 96) / .9), 0 0 1em rgb(var(--tm-b, 255 110 190) / .6), 0 .05em 0 rgb(0 0 0 / .4); }
      .z18-evt-num-texto { font-size: clamp(2.6rem, 13vw, 5.5rem); padding: 0 1rem; }
      .z18-evt-bob { will-change: transform; }
      .z18-evt-bob svg { display: block; width: 100%; height: auto; overflow: visible; }
      .z18-evt-ren { animation: z18-evt-brinca .5s cubic-bezier(.45, 0, .55, 1) infinite alternate; }
      .z18-evt-nariz { animation: z18-evt-nariz .7s cubic-bezier(.45, 0, .55, 1) infinite alternate; }
      /* Chorro de chispas al tocar «Agregar» (Año Nuevo, Reyes, Verano y Carnaval ya traen estas reglas en su propio CSS; Navidad y Neón no, así que van también acá: son iguales, no se pisan) */
      .z18-evt-pop { position: fixed; left: 0; top: 0; width: 0; height: 0; z-index: 70; pointer-events: none; }
      .z18-evt-pop i { position: absolute; left: -.22rem; top: -.22rem; width: .44rem; height: .44rem; border-radius: 50%; background: rgb(var(--k)); box-shadow: 0 0 .55rem rgb(var(--k) / .9);
                       animation: z18-evt-chorro .85s cubic-bezier(.12, .75, .3, 1) forwards; }
      .z18-evt-pop i:nth-child(3n) { border-radius: 0; rotate: 45deg; }
      @keyframes z18-evt-chorro { 0% { transform: translate(0, 0) scale(1); opacity: 1; } 100% { transform: translate(var(--dx), var(--dy)) scale(.25); opacity: 0; } }
      @keyframes z18-evt-brinca { from { transform: translateY(0); } to { transform: translateY(-4px); } }
      @keyframes z18-evt-nariz { from { opacity: .45; } to { opacity: 1; } }
      /* El botón 🔊 de abajo a la izquierda: los colores salen de la paleta del tema (cada tema nombra la suya) */
      .z18-snd { position: fixed; left: max(.75rem, env(safe-area-inset-left)); bottom: max(1rem, env(safe-area-inset-bottom)); z-index: 56; display: grid; place-items: center; width: 2.75rem; height: 2.75rem; padding: 0; border-radius: 9999px; cursor: pointer;
                 color: rgb(var(--tm-on, 255 255 255)); -webkit-tap-highlight-color: transparent;
                 background: linear-gradient(135deg, rgb(var(--tm-boton, var(--nav-rojo, var(--est-rosa-boton, 214 0 116)))), rgb(var(--tm-boton-hondo, var(--nav-rojo-hondo, var(--est-violeta, 150 0 130)))));
                 border: 1px solid rgb(var(--tm-c, var(--nav-oro, var(--est-cian, 255 255 255))) / .9); box-shadow: 0 2px 12px rgb(var(--tm-a, var(--nav-oro, var(--est-rosa, 255 208 96))) / .5); }
      .z18-snd:active { transform: scale(.92); }
      .z18-snd:focus-visible { box-shadow: 0 0 0 3px rgb(var(--tm-a, var(--nav-oro, 255 208 96))), 0 0 0 5px rgb(0 0 0 / .55); }
      .z18-snd[aria-pressed="false"] .z18-snd-on, .z18-snd[aria-pressed="true"] .z18-snd-off { display: none; }
      .z18-snd[aria-pressed="true"] { animation: z18-snd-late 2.6s cubic-bezier(.42, 0, .58, 1) infinite alternate; }
      .z18-snd-nuevo { animation: z18-snd-aviso 1.7s cubic-bezier(0, 0, .58, 1) 3; }
      @keyframes z18-snd-late { from { box-shadow: 0 2px 10px rgb(var(--tm-a, var(--nav-oro, 255 208 96)) / .35); } to { box-shadow: 0 2px 18px rgb(var(--tm-a, var(--nav-oro, 255 208 96)) / .85); } }
      @keyframes z18-snd-aviso { 0% { box-shadow: 0 0 0 0 rgb(var(--tm-a, var(--nav-oro, 255 208 96)) / .8); } 100% { box-shadow: 0 0 0 1.1rem rgb(var(--tm-a, var(--nav-oro, 255 208 96)) / 0); } }
      @media (prefers-reduced-motion: reduce) { .z18-snd, .z18-snd-nuevo, .z18-evt-ren, .z18-evt-nariz { animation: none; } .z18-evt-pop { display: none; } }
    `;

    const timers = new Set(), anims = new Set();                                                         // todo lo que está corriendo (se cancela al apagar el tema)
    const temporizar = (fn, ms) => { const id = setTimeout(() => { timers.delete(id); try { fn(); } catch (e) { /* un adorno nunca rompe nada */ } }, ms); timers.add(id); return id; };
    const animar = (el, frames, opc, alTerminar) => {
      let a;
      try { a = el.animate(frames, opc); } catch (e) { if (alTerminar) alTerminar(); return null; }       // un navegador sin element.animate: sin adorno, nada más
      anims.add(a);
      a.onfinish = () => { anims.delete(a); if (alTerminar) alTerminar(); };
      a.oncancel = () => anims.delete(a);
      return a;
    };
    const hacer = (tag, css, texto) => { const n = document.createElement(tag); if (css) n.style.cssText = css; if (texto != null) n.textContent = texto; return n; };
    const capaDe = (id, clase) => { let c = document.getElementById(id); if (!c) { c = hacer('div'); c.id = id; c.className = clase; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c); } return c; };
    const capaFx = () => capaDe('z18-fx', 'z18-evt-fx');
    const capaVisitas = () => capaDe('z18-visitas', 'z18-evt-visitas');

    /* Un puñado de partículas que salen de (x, y): o = { n, vel: [mín, máx] px, ang: [rad, rad] (todo el círculo si falta), tam, grav, vida (ms), forma: 'punto' | 'confeti' | 'glifo', glifo, colores, rot, en } */
    const particulas = (x, y, o) => {
      const c = o.en || capaFx();
      if (c.childElementCount > 220) return;                                                              // tope: nunca se acumulan sin límite
      const cols = o.colores || paleta(), forma = o.forma || 'punto';
      for (let i = 0; i < (o.n || 12); i++) {
        const a = o.ang ? rnd(o.ang[0], o.ang[1]) : rnd(0, 6.2832), v = rnd(o.vel[0], o.vel[1]), t = rnd(o.tam[0], o.tam[1]), col = cols[i % cols.length];
        const dx = Math.cos(a) * v, dy = Math.sin(a) * v, g = o.grav || 0, rot = o.rot ? rnd(-o.rot, o.rot) : 0, pos = 'position:absolute;left:' + x + 'px;top:' + y + 'px;';
        const css = forma === 'glifo' ? pos + 'font:normal ' + t + 'px/1 sans-serif;margin:' + (-t / 2) + 'px 0 0 ' + (-t / 2) + 'px;color:rgb(' + col + ');text-shadow:0 0 6px rgb(' + col + ' / .8)'
          : forma === 'confeti' ? pos + 'width:' + t * .6 + 'px;height:' + t + 'px;margin:' + (-t / 2) + 'px 0 0 ' + (-t * .3) + 'px;border-radius:1px;background:rgb(' + col + ')'
          : pos + 'width:' + t + 'px;height:' + t + 'px;margin:' + (-t / 2) + 'px 0 0 ' + (-t / 2) + 'px;border-radius:50%;background:rgb(' + col + ');box-shadow:0 0 ' + t * 1.6 + 'px rgb(' + col + ' / .85)';
        const el = hacer('i', css, forma === 'glifo' ? o.glifo : null);
        c.appendChild(el);
        animar(el, [
          { transform: 'translate(0px, 0px) rotate(0deg) scale(1)', opacity: 1 },
          { transform: 'translate(' + dx * .62 + 'px, ' + (dy * .62 + g * .14) + 'px) rotate(' + rot * .5 + 'deg) scale(1)', opacity: 1, offset: .55 },
          { transform: 'translate(' + dx + 'px, ' + (dy + g) + 'px) rotate(' + rot + 'deg) scale(.35)', opacity: 0 }
        ], { duration: (o.vida || 1000) * rnd(.8, 1.2), easing: 'cubic-bezier(.12, .7, .35, 1)', fill: 'forwards' }, () => el.remove());
      }
    };
    const aro = (x, y, col, max, dur, espera, en) => {                                                    // un anillo que se abre y se desvanece
      const el = hacer('i', 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;border:2px solid rgb(' + col + ');box-shadow:0 0 10px rgb(' + col + ' / .7);opacity:0');
      (en || capaFx()).appendChild(el);
      animar(el, [{ transform: 'scale(.4)', opacity: .95 }, { transform: 'scale(' + max / 20 + ')', opacity: 0 }], { duration: dur, delay: espera || 0, easing: 'cubic-bezier(.2, .7, .3, 1)', fill: 'forwards' }, () => el.remove());
    };

    /* «Agregar al carrito»: suena, el emoji del tema vuela en arco hasta el carrito (que rebota al llegar) y, en Navidad y Neón, salen chispas del botón (los otros cuatro ya las arman solos).
       Solo cuenta si el pedido de verdad sumó una unidad: se compara el carrito guardado antes y después del clic. */
    const unidades = () => { try { const c = JSON.parse(leer('z18-cart') || '{}'); return Object.keys(c).reduce((s, n) => s + (+c[n] || 0), 0); } catch (e) { return null; } };
    const llego = (x, y, cb) => {
      animar(cb, [{ transform: 'scale(1)' }, { transform: 'scale(1.2)', offset: .4 }, { transform: 'scale(1)' }], { duration: 340, easing: 'cubic-bezier(0, 0, .58, 1)' });
      aro(x, y, paleta()[0], 78, 560);
      particulas(x, y, { n: 8, vel: [26, 60], tam: [2.5, 4.5], grav: 40, vida: 650 });
      tocar('llega', { pan: panEn(x) * .5 });
    };
    const volarAlCarrito = (x0, y0) => {
      const cb = document.getElementById('cartBtn');
      if (!cb || sinMovimiento() || !cb.getClientRects().length) return;
      const r = cb.getBoundingClientRect(), x1 = r.left + r.width / 2, y1 = r.top + r.height / 2, dur = entre(560, 900, 380 + Math.hypot(x1 - x0, y1 - y0) * .5);
      const ext = hacer('i', 'position:absolute;left:0;top:0'), emo = hacer('span', 'position:absolute;left:0;top:0;display:block;margin:-.9rem 0 0 -.9rem;font:normal 1.7rem/1 sans-serif', VUELA[K] || '✨');
      ext.appendChild(emo);
      capaFx().appendChild(ext);
      animar(ext, [{ transform: 'translateX(' + x0 + 'px)' }, { transform: 'translateX(' + x1 + 'px)' }], { duration: dur, easing: 'cubic-bezier(.3, .1, .55, 1)', fill: 'forwards' });        // en horizontal, parejo…
      animar(emo, [{ transform: 'translateY(' + y0 + 'px) scale(.6) rotate(0deg)', opacity: 1 }, { transform: 'translateY(' + y1 + 'px) scale(.5) rotate(540deg)', opacity: .95 }],            // …y en vertical sube primero y cae: un arco
        { duration: dur, easing: 'cubic-bezier(.35, -.65, .7, 1)', fill: 'forwards' }, () => { ext.remove(); llego(x1, y1, cb); });
    };
    const efectoAgregar = (x, y) => {
      tocar('agregar', { pan: panEn(x) * .5 });
      if (sinMovimiento()) return;
      if (!Object.prototype.hasOwnProperty.call(PALETA, K)) chispas(x, y, paleta());
      volarAlCarrito(x, y);
    };

    /* Tocar el logo: un pequeño show propio de cada tema (el logo da un saltito, suena y salen partículas del punto tocado). Se puede repetir cada 1,5 s. */
    const MOSTRAR = {
      navidad: (x, y) => { particulas(x, y, { n: 14, forma: 'glifo', glifo: '❄', vel: [40, 110], ang: [-2.9, -.25], tam: [12, 22], grav: 90, vida: 1500, rot: 200, colores: ['255 255 255', '190 225 255'] }); particulas(x, y, { n: 10, vel: [40, 90], tam: [2.5, 4.5], grav: 60, vida: 1000 }); },
      estreno: (x, y, r, img) => { aro(x, y, paleta()[0], 190, 760); aro(x, y, paleta()[1], 190, 760, 140); aro(x, y, paleta()[2], 190, 760, 280); animar(img, [{ opacity: 1 }, { opacity: .3, offset: .18 }, { opacity: 1, offset: .34 }, { opacity: .55, offset: .5 }, { opacity: 1 }], { duration: 560 }); },
      anionuevo: (x, y) => {                                                                              // un cohete sale del logo y estalla arriba
        const alto = entre(70, 170, y - 30), c = paleta(), cohete = hacer('i', 'position:absolute;left:' + (x - 1.5) + 'px;top:' + y + 'px;width:3px;height:26px;border-radius:2px;opacity:.95;background:linear-gradient(to top, transparent, rgb(' + c[1 % c.length] + '))');
        capaFx().appendChild(cohete);
        animar(cohete, [{ transform: 'translateY(0px)' }, { transform: 'translateY(' + -alto + 'px)' }], { duration: 620, easing: 'cubic-bezier(.3, .6, .5, 1)', fill: 'forwards' }, () => cohete.remove());
        temporizar(() => { particulas(x, y - alto, { n: 26, vel: [70, 130], tam: [3, 5], grav: 60, vida: 1200 }); particulas(x, y - alto, { n: 14, vel: [28, 60], tam: [2, 4], grav: 70, vida: 1000, colores: ['255 255 255'] }); }, 620);
      },
      reyes: (x, y) => { particulas(x, y, { n: 12, forma: 'glifo', glifo: '✦', vel: [30, 100], ang: [-3.4, -.1], tam: [14, 26], grav: 120, vida: 1600, rot: 120 }); particulas(x, y, { n: 16, vel: [20, 80], tam: [2, 4], grav: 80, vida: 1300 }); },
      verano: (x, y) => { particulas(x, y, { n: 18, vel: [70, 150], ang: [-2.8, -.35], tam: [3, 6], grav: 230, vida: 950, colores: ['120 215 255', '255 255 255', '80 190 240'] }); aro(x, y, '255 255 255', 120, 700); },
      carnaval: (x, y) => { particulas(x, y, { n: 36, forma: 'confeti', vel: [90, 230], ang: [-2.6, -.55], tam: [7, 13], grav: 260, vida: 1900, rot: 560 }); },
      nochebuena: (x, y) => { aro(x, y, '255 226 140', 150, 760); particulas(x, y, { n: 12, forma: 'glifo', glifo: '✦', vel: [40, 110], ang: [-2.9, -.25], tam: [12, 22], grav: 90, vida: 1500, rot: 200, colores: ['255 226 140', '255 255 255', '150 235 185'] }); particulas(x, y, { n: 10, vel: [40, 90], tam: [2.5, 4.5], grav: 60, vida: 1000 }); },
      navidadnueva: (x, y) => {                                                                           // un estallido festivo: dos aros (oro y cereza), estrellitas, copos y chispas de los colores de las luces
        aro(x, y, '255 214 120', 160, 800); aro(x, y, '255 110 120', 160, 800, 140);
        particulas(x, y, { n: 12, forma: 'glifo', glifo: '✦', vel: [40, 120], ang: [-2.9, -.25], tam: [12, 24], grav: 90, vida: 1600, rot: 200, colores: ['255 214 120', '255 255 255', '255 130 140', '130 230 170'] });
        particulas(x, y, { n: 8, forma: 'glifo', glifo: '❄', vel: [30, 90], ang: [-2.9, -.25], tam: [11, 18], grav: 80, vida: 1500, rot: 160, colores: ['255 255 255', '190 225 255'] });
        particulas(x, y, { n: 14, vel: [40, 110], tam: [2.5, 4.5], grav: 60, vida: 1100, colores: ['255 214 120', '255 110 120', '130 230 170', '255 255 255'] });
      }
    };
    const alLogo = (e, img) => {
      const r = img.getBoundingClientRect(), x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2;
      tocar('logo', { pan: panEn(x) * .4 });
      if (sinMovimiento()) return;
      animar(img, [{ transform: 'scale(1) rotate(0deg)' }, { transform: 'scale(1.11) rotate(-2.4deg)', offset: .3 }, { transform: 'scale(.97) rotate(1.4deg)', offset: .62 }, { transform: 'scale(1) rotate(0deg)' }], { duration: 560, easing: 'cubic-bezier(.3, .1, .3, 1)' });
      if (MOSTRAR[K]) MOSTRAR[K](x, y, r, img);
    };
    let ultimoLogo = -1e9;
    const alClic = e => {                                                                                 // un solo oyente en la fase de captura: mira, dibuja y nunca toca el pedido
      try {
        const t = e.target;
        if (!t || !t.closest) return;
        const add = t.closest(dentroDe);
        if (add) {
          const r = add.getBoundingClientRect(), x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2, antes = unidades();
          setTimeout(() => {                                                                              // después de que la web sumó (o no) la unidad
            const des = unidades();
            if (antes !== null && des !== null && des <= antes) return;
            try { efectoAgregar(x, y); } catch (err) { /* un adorno nunca rompe el pedido */ }
          }, 0);
          return;
        }
        if (t.closest('#logo') && performance.now() - ultimoLogo > 1500) { ultimoLogo = performance.now(); alLogo(e, t.closest('#logo')); }
      } catch (err) { /* un adorno nunca rompe el pedido */ }
    };

    /* La cuenta regresiva (Año Nuevo, Reyes, Nochebuena y Navidad nueva): en los últimos 10 segundos un número grande por segundo con su tic-tac y, a la hora en punto, fogonazo, lluvia de confeti y el texto del cartel */
    const numeroGrande = (texto, ms, chico) => {
      const el = hacer('div', '', texto);
      el.className = 'z18-evt-num' + (chico ? ' z18-evt-num-texto' : '');
      capaFx().appendChild(el);
      animar(el, [{ transform: 'scale(1.9)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: .16 }, { transform: 'scale(.94)', opacity: .92, offset: .7 }, { transform: 'scale(.8)', opacity: 0 }], { duration: ms, easing: 'cubic-bezier(.2, .8, .3, 1)', fill: 'forwards' }, () => el.remove());
    };
    const festejo = () => {
      const c = capaFx(), col = paleta(), W = innerWidth, H = innerHeight;
      const f = hacer('i', 'position:absolute;left:0;top:0;right:0;bottom:0;opacity:0;background:radial-gradient(circle at 50% 34%, rgb(255 255 255 / .85), rgb(' + col[0] + ' / .4) 40%, transparent 72%)');
      c.appendChild(f);
      animar(f, [{ opacity: 0 }, { opacity: .95, offset: .12 }, { opacity: 0 }], { duration: 1100, easing: 'cubic-bezier(0, 0, .58, 1)', fill: 'forwards' }, () => f.remove());
      for (let i = 0; i < 64; i++) {                                                                      // lluvia de confeti de punta a punta de la pantalla
        const t = rnd(7, 12), sway = rnd(-70, 70), rot = rnd(360, 1080) * (Math.random() < .5 ? -1 : 1), k = (i % 5 === 4) ? '255 255 255' : col[i % col.length];
        const p = hacer('i', 'position:absolute;left:' + rnd(0, W) + 'px;top:0;width:' + t * .6 + 'px;height:' + t + 'px;border-radius:1px;background:rgb(' + k + ');opacity:0');
        c.appendChild(p);
        animar(p, [{ transform: 'translate(0px, -30px) rotate(0deg)', opacity: 1 }, { transform: 'translate(' + sway + 'px, ' + H * .5 + 'px) rotate(' + rot * .5 + 'deg)', opacity: 1, offset: .55 }, { transform: 'translate(' + -sway / 2 + 'px, ' + (H + 40) + 'px) rotate(' + rot + 'deg)', opacity: 1 }],
          { duration: rnd(2600, 4800), delay: rnd(0, 1300), easing: 'linear', fill: 'forwards' }, () => p.remove());
      }
      const chip = document.querySelector('.z18-evt-cuenta');
      if (chip && chip.textContent) numeroGrande(chip.textContent, 3400, true);
    };
    /* Nochebuena · la medianoche (≈ 9 s, a la par del sonido: ver «brindis» en SONIDOS.nochebuena): un resplandor dorado, un aro de luz por cada una de las doce campanadas, cinco fuegos que estallan
       arriba (cada uno a la hora de su estallido sonoro: 1,1 · 2,9 · 4,4 · 5,9 · 7,5 s), estrellas doradas que caen como nieve y, en grande, el cartel «¡Feliz Navidad!» */
    let sinVisitasHasta = 0;                                                                              // hasta cuándo no pasa ningún visitante por su cuenta (lo mira lanzarVisita)
    const festejoNoche = () => {
      sinVisitasHasta = Date.now() + 13000;                                                               // en la medianoche no pasa Papá Noel: si estaba pasando se va, y hasta que termina no sale otro
      if (visita.parar) visita.parar();
      const c = capaFx(), W = innerWidth, H = innerHeight, oro = '255 214 120';
      const f = hacer('i', 'position:absolute;left:0;top:0;right:0;bottom:0;opacity:0;background:radial-gradient(circle at 50% 38%, rgb(255 244 200 / .8), rgb(' + oro + ' / .38) 38%, transparent 72%)');
      c.appendChild(f);
      animar(f, [{ opacity: 0 }, { opacity: .95, offset: .08 }, { opacity: .35, offset: .4 }, { opacity: 0 }], { duration: 3600, easing: 'cubic-bezier(0, 0, .58, 1)', fill: 'forwards' }, () => f.remove());
      for (let i = 0; i < 12; i++) aro(W / 2, H * .34, i % 3 === 2 ? '255 255 255' : oro, Math.min(W, H) * .55, 1500, 100 + i * 640);              // una campanada, un aro
      [[1100, .24, .2], [2900, .76, .26], [4400, .38, .16], [5900, .64, .3], [7500, .5, .2]].forEach(([ms, fx, fy], i) => temporizar(() => {
        const x = W * fx, y = H * fy, cols = [['255 214 120', '255 244 200'], ['255 92 104', '255 190 190'], ['132 232 176', '230 255 240']][i % 3];
        particulas(x, y, { n: 30, vel: [90, 190], tam: [3, 5.5], grav: 70, vida: 1500, colores: cols });
        particulas(x, y, { n: 14, vel: [40, 90], tam: [2, 4], grav: 80, vida: 1300, colores: ['255 255 255'] });
        aro(x, y, cols[0], 120, 700);
      }, ms));
      const GLIFOS = ['✦', '✧', '❄', '✦'], COL = ['255 226 140', '255 255 255', '150 235 185', '255 140 150'];
      for (let i = 0; i < 40; i++) {                                                                      // estrellas doradas que caen despacio de punta a punta de la pantalla
        const s = rnd(11, 22), sway = rnd(-60, 60), k = COL[i % COL.length];
        const p = hacer('i', 'position:absolute;left:' + rnd(0, W) + 'px;top:0;font:normal ' + s + 'px/1 sans-serif;color:rgb(' + k + ');text-shadow:0 0 8px rgb(' + k + ' / .85);opacity:0', GLIFOS[i % GLIFOS.length]);
        c.appendChild(p);
        animar(p, [{ transform: 'translate(0px, -30px) rotate(0deg)', opacity: 0 }, { transform: 'translate(' + sway * .5 + 'px, ' + H * .12 + 'px) rotate(90deg)', opacity: .95, offset: .12 },
          { transform: 'translate(' + sway + 'px, ' + H * .62 + 'px) rotate(270deg)', opacity: .9, offset: .7 }, { transform: 'translate(' + -sway / 2 + 'px, ' + (H + 30) + 'px) rotate(420deg)', opacity: 0 }],
          { duration: rnd(5200, 8800), delay: rnd(0, 3200), easing: 'linear', fill: 'forwards' }, () => p.remove());
      }
      const chip = document.querySelector('.z18-evt-cuenta');
      if (chip && chip.textContent) numeroGrande(chip.textContent, 3800, true);
    };
    const FESTEJO = { nochebuena: festejoNoche };                                                         // la medianoche propia de cada tema (los que no están acá usan el confeti de siempre)
    let ultimoN = 0;
    const alTic = e => {
      try {
        const n = Math.ceil(((e.detail && e.detail.falta) || 0) / 1000);
        if (!n || n === ultimoN || !eventoOn()) return;
        ultimoN = n;
        if (!sinMovimiento()) numeroGrande(String(n), 900);
        tocar('tic', { tac: n % 2 === 0, final: n === 1 });
      } catch (err) { /* un adorno nunca rompe nada */ }
    };
    const alBrindis = () => {
      try {
        if (!eventoOn()) return;
        ultimoN = 0;
        tocar('brindis');
        if (!sinMovimiento()) (FESTEJO[K] || festejo)();
      } catch (err) { /* un adorno nunca rompe nada */ }
    };

    /* Sonido sincronizado con lo que se ve: el navegador avisa cuando una animación de CSS empieza o vuelve a empezar su ciclo (animationstart / animationiteration); de ahí y de en qué punto
       del ciclo está (la API de animaciones lo dice) se calcula el instante exacto del estallido, del paso de la estrella fugaz, del destello o de la ola, y se programa el sonido para ese momento. */
    const progreso = e => {                                                                               // en qué punto (0…1) de su ciclo está la animación y cuánto dura el ciclo (s)
      try {
        const an = e.target.getAnimations ? e.target.getAnimations().find(a => a.animationName === e.animationName) : null;
        if (an && an.effect) { const t = an.effect.getComputedTiming(); if (t.progress != null && isFinite(t.duration) && t.duration > 0) return { p: t.progress % 1, d: t.duration / 1000 }; }
      } catch (x) { /* sin la API: se estima con el estilo calculado */ }
      const cs = getComputedStyle(e.target), d = parseFloat(cs.animationDuration) || 4, dl = parseFloat(cs.animationDelay) || 0;
      return { p: e.type === 'animationstart' ? (((-dl / d) % 1) + 1) % 1 : 0, d };
    };
    const enPunto = (e, punto, accion) => {                                                               // hace `accion` justo cuando la animación llega al «punto» de su ciclo
      const { p, d } = progreso(e), falta = (((punto - p) % 1) + 1) % 1 * d;
      if (falta < .02) accion(); else if (falta < 8) temporizar(accion, falta * 1000);
    };
    const numDe = (el, prop) => parseFloat(el.style.getPropertyValue(prop)) || 0;
    const fuegoSync = e => {                                                                              // un fuego artificial del cielo de Año Nuevo: silbido al subir y estallido al abrirse (al 30 % del ciclo)
      const el = e.target, cl = el.classList, dist = cl.contains('z18-evt-muylejos') ? .85 : cl.contains('z18-evt-lejos') ? .5 : 0;
      const tipo = (/z18-evt-fw-(\w+)/.exec(el.className) || [])[1] || 'peonia', pan = entre(-.9, .9, numDe(el, '--dx') / 34), { p, d } = progreso(e);
      if (p < .02 && !dist) tocar('lanzar', { dur: d * .29, pan, ambiente: true });
      enPunto(e, .3, () => tocar('estallido', { tipo, dist, pan, ambiente: true }));
    };
    const SYNC = {
      'z18-evt-estalla': fuegoSync, 'z18-evt-sauce': fuegoSync,
      'z18-evt-fugaz': e => enPunto(e, .62, () => tocar('fugaz', { ambiente: true, pan: entre(-.7, .7, (numDe(e.target, '--x') / 100 - .5) * 1.6) })),
      'z18-evt-destello': e => enPunto(e, .1, () => { if (Math.random() < .6) tocar('destello', { ambiente: true, pan: entre(-.7, .7, (numDe(e.target, '--x') - 50) / 60) }); }),
      'z18-evt-vuela': e => enPunto(e, .5, () => tocar('gaviota', { ambiente: true })),
      'z18-evt-oleaje': e => { if (!e.target.classList.contains('z18-evt-ola2') && !e.target.classList.contains('z18-evt-ola3')) tocar('ola', { ambiente: true }); },
      'z18-evt-baila': () => { if (!visita.activa) tocar('ritmo', { ambiente: true }); },
      'z18-evt-caida': () => { if (Math.random() < .5) tocar('nota', { ambiente: true, pan: rnd(-.5, .5) }); },
      'z18-evt-avance': () => tocar('pulso', { ambiente: true })
    };
    const alAnimacion = e => {
      if (!quiere || !ac || ac.state !== 'running') return;                                               // lo más barato primero: con el sonido apagado esto sale en una línea
      const h = SYNC[e.animationName];
      if (!h) return;
      try { h(e); } catch (err) { /* un adorno nunca rompe nada */ }
    };

    /* ── 4 · LOS VISITANTES: cada tanto pasa alguien famoso del tema por la página ──────────────────────────────────────────────────────────────────────────────────────────────
       Navidad: Papá Noel con su trineo y los renos (Rudolph con la nariz roja) cruzando la pantalla, con cascabeles, un «¡jo, jo, jo!» y un regalo que cae · Año Nuevo: una bengala que escribe el año nuevo en el aire ·
       Reyes: la estrella de Belén cruzando el cielo · Verano: una pelota de playa que rebota de lado a lado · Carnaval: pasa la comparsa con sus tambores · Nochebuena: Papá Noel cruza volando frente a una luna enorme · Navidad nueva (25 y 26): Papá Noel pasa en su moto de reparto, salta una lomita de nieve y suelta un regalo.
       Aparecen unos segundos después de abrir la página y después cada uno o dos minutos; nunca con un panel abierto, con la pestaña en segundo plano ni con «reducir movimiento». Cruzan por una capa
       fija por delante de la página (y de la barra de categorías) y por debajo de los paneles; no reciben toques, así que nunca bloquean nada. Con el sonido prendido, suenan. */
    const visita = { activa: false, n: 0, parar: null };
    const HORARIO = { navidad: { primera: [9, 15], cada: [60, 100] }, anionuevo: { primera: [12, 20], cada: [70, 110] }, reyes: { primera: [11, 18], cada: [65, 105] }, verano: { primera: [10, 16], cada: [50, 85] }, carnaval: { primera: [10, 16], cada: [55, 90] }, nochebuena: { primera: [8, 14], cada: [60, 95] }, navidadnueva: { primera: [8, 14], cada: [60, 95] } };
    const hayPanel = () => ['overlay', 'authOverlay', 'avisosOverlay', 'clearOverlay', 'upsellOverlay', 'misionOverlay'].some(id => { const n = document.getElementById(id); return !!n && !n.classList.contains('hidden'); });
    const easeIO = p => (p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);

    /* Papá Noel: el trineo (rojo y dorado), el saco de regalos y tres renos; el de adelante, Rudolph, con la nariz brillando. Dibujado con SVG propio, mira hacia la derecha. */
    const SANTA = '<svg viewBox="0 0 400 112" focusable="false" aria-hidden="true"><defs><radialGradient id="z18-evt-resp"><stop offset="0" stop-color="#ff4040" stop-opacity=".95"/><stop offset=".45" stop-color="#ff2020" stop-opacity=".45"/><stop offset="1" stop-color="#ff2020" stop-opacity="0"/></radialGradient>'
      + '<g id="z18-evt-reno"><path d="M-10 4L-27 9.5L-26 13L-8.5 8.5Z" fill="#7d5128"/><path d="M-5 5L-21 16L-18.5 18.5L-2.5 8.5Z" fill="#7d5128"/><path d="M9 4L26 7.5L25.5 11L8 8.5Z" fill="#7d5128"/><path d="M5.5 5L21 15L18.5 18L3 8.5Z" fill="#7d5128"/>'
      + '<ellipse cx="0" cy="0" rx="16.5" ry="8.2" fill="#a86d3a"/><path d="M-4 4C2 8 10 7.5 15 3C10 9 0 10 -4 4Z" fill="#e8c9a0" opacity=".8"/><path d="M-15.5 -3L-22 -7.5L-18 .5Z" fill="#a86d3a"/><path d="M8.5 -5L17.5 -18L25.5 -14.5L16.5 -1Z" fill="#a86d3a"/>'
      + '<ellipse cx="25" cy="-17.5" rx="7" ry="4" transform="rotate(24 25 -17.5)" fill="#a86d3a"/><path d="M19.5 -19.5L16.5 -26.5L23.5 -22Z" fill="#a86d3a"/>'
      + '<path d="M22.5 -21C20.5 -31 25 -37 26.5 -40M24 -27.5C29 -29 32 -33 33 -37.5M21.5 -25C17 -28.5 15.5 -33 15.5 -37" fill="none" stroke="#e3c79a" stroke-width="1.9" stroke-linecap="round"/></g></defs>'
      + '<g stroke-linejoin="round"><path d="M126 60L196 50M196 50L264 56M264 56L332 46" stroke="#f2c14e" stroke-width="1.5" fill="none" opacity=".9"/>'
      + '<g class="z18-evt-ren" style="animation-delay:-.3s"><use href="#z18-evt-reno" transform="translate(212 56)"/></g><g class="z18-evt-ren" style="animation-delay:-.1s"><use href="#z18-evt-reno" transform="translate(282 60)"/></g>'
      + '<g class="z18-evt-ren" style="animation-delay:-.4s"><use href="#z18-evt-reno" transform="translate(352 50)"/><circle class="z18-evt-nariz" cx="383" cy="34" r="9" fill="url(#z18-evt-resp)"/><circle cx="383" cy="34.5" r="2.6" fill="#ff2b2b"/></g>'
      + '<path d="M6 92C8 102 60 103 122 94C137 92 139 78 129 73" fill="none" stroke="#f2c14e" stroke-width="3.6" stroke-linecap="round"/><path d="M40 84L38 94M96 84L98 92" stroke="#f2c14e" stroke-width="3" stroke-linecap="round"/>'
      + '<path d="M10 56L126 56C126 74 114 88 94 88L42 88C22 88 10 76 10 56Z" fill="#d62839"/><path d="M14 70C40 78 90 78 122 66" stroke="#f2c14e" stroke-width="2" fill="none" opacity=".85"/><path d="M10 56L126 56" stroke="#f2c14e" stroke-width="4.4" stroke-linecap="round"/>'
      + '<path d="M12 56C-3 54 -5 39 8 35C14 33 19 37 17 41" fill="none" stroke="#f2c14e" stroke-width="4.2" stroke-linecap="round"/><path d="M16 56C10 34 40 24 57 37C66 45 62 56 62 56Z" fill="#8b5a2b"/><path d="M38 31C36 26 43 24 46 29" stroke="#f2c14e" stroke-width="3" fill="none" stroke-linecap="round"/>'
      + '<rect x="42" y="38" width="15" height="15" rx="1.5" fill="#2fa86a"/><path d="M49.5 38V53M42 45.5H57" stroke="#ffd45c" stroke-width="2.4"/><path d="M68 56C66 37 79 30 92 34C103 38 103 50 101 56Z" fill="#d62839"/><path d="M68 53L100 53" stroke="#fff" stroke-width="3" opacity=".9"/>'
      + '<circle cx="88" cy="26" r="8.4" fill="#ffd9b8"/><path d="M80.5 28C81 43 94 43 95.5 28C92 32 84 32 80.5 28Z" fill="#fff"/><path d="M78 24C79 9 96 7 98.5 22C92 19 84 19 78 24Z" fill="#d62839"/><path d="M77.5 23C86 19.5 94 19.5 99 22.5" stroke="#fff" stroke-width="3.8" stroke-linecap="round" fill="none"/>'
      + '<circle cx="100.5" cy="20.5" r="3.8" fill="#fff"/><path d="M96 41L118 48" stroke="#d62839" stroke-width="7.4" stroke-linecap="round"/><circle cx="120.5" cy="48.5" r="3.8" fill="#fff"/></g></svg>';
    /* La estrella de Belén con su cola, mirando a la derecha (el origen del dibujo es el centro de la estrella) */
    const COMETA = '<svg viewBox="-160 -24 200 48" focusable="false" aria-hidden="true"><defs><linearGradient id="z18-evt-cola" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#ffcf4d" stop-opacity=".95"/><stop offset="1" stop-color="#ffcf4d" stop-opacity="0"/></linearGradient>'
      + '<radialGradient id="z18-evt-aura"><stop offset="0" stop-color="#fff3b0" stop-opacity=".9"/><stop offset=".5" stop-color="#ffd24d" stop-opacity=".35"/><stop offset="1" stop-color="#ffd24d" stop-opacity="0"/></radialGradient></defs>'
      + '<path d="M0 -3.5L-158 -10L-158 10L0 3.5Z" fill="url(#z18-evt-cola)"/><circle r="21" fill="url(#z18-evt-aura)"/>'
      + '<path class="z18-evt-estrella" d="M0 -18L4.6 -4.6L18 0L4.6 4.6L0 18L-4.6 4.6L-18 0L-4.6 -4.6Z" fill="#fff3b0" stroke="#e39b0e" stroke-width="1.4" stroke-linejoin="round"/></svg>';
    /* Los diez dígitos de un solo trazo (como los dibujaría una bengala en el aire), en una celda de 40 × 56 */
    const DIGITOS = { '0': 'M20 3C7 3 4 18 4 28C4 40 8 53 20 53C32 53 36 40 36 28C36 18 33 3 20 3Z', '1': 'M8 16L24 4L24 54', '2': 'M6 16C6 4 34 2 34 18C34 30 16 40 6 52L36 52', '3': 'M6 10C10 2 34 2 34 16C34 26 22 28 16 28C24 28 36 32 36 42C36 56 8 58 4 46',
      '4': 'M28 54L28 4L4 38L38 38', '5': 'M34 4L10 4L8 28C14 22 36 22 36 40C36 54 12 58 4 46', '6': 'M32 6C20 2 6 14 6 36C6 58 36 58 36 40C36 24 14 22 6 38', '7': 'M5 6L35 6C28 22 22 36 18 54',
      '8': 'M20 28C8 28 6 6 20 4C34 6 32 28 20 28C6 30 4 54 20 54C36 54 34 30 20 28Z', '9': 'M34 22C34 4 6 4 6 20C6 36 34 34 34 22C34 40 28 54 12 54' };

    /* El armazón de cada visita: crea sus nodos en la capa, lleva la cuenta de lo que hay que cancelar y se desarma solo al terminar (o al apagar el tema) */
    const correr = (def, opc) => new Promise(resolve => {
      const V = { cont: capaVisitas(), nodos: [], tmrs: [], anis: [], raf: 0, opc: opc || {}, hecho: false };
      V.animar = (el, frames, o, fin) => { const a = animar(el, frames, o, fin); if (a) V.anis.push(a); return a; };
      V.terminar = () => {
        if (V.hecho) return;
        V.hecho = true;
        V.tmrs.forEach(t => { clearTimeout(t); clearInterval(t); });
        cancelAnimationFrame(V.raf);
        V.anis.forEach(a => { try { a.cancel(); } catch (e) { /* ya terminó */ } });
        V.nodos.forEach(n => n.remove());
        visita.activa = false; visita.parar = null;
        resolve(true);
      };
      visita.activa = true; visita.n++; visita.parar = V.terminar;
      try { def(V); } catch (e) { console.warn('[Z18] visita:', e); V.terminar(); }
    });
    const poner = (V, el) => { V.cont.appendChild(el); V.nodos.push(el); return el; };
    const estela = (V, x, y, cols, extra) => {                                                         // una chispita que se queda atrás y cae mientras se apaga
      if (V.cont.childElementCount > 120) return;
      const t = rnd(3, 6.5), c = uno(cols), p = hacer('i', 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + t + 'px;height:' + t + 'px;margin:' + (-t / 2) + 'px 0 0 ' + (-t / 2) + 'px;border-radius:50%;background:rgb(' + c + ');box-shadow:0 0 ' + t * 2 + 'px rgb(' + c + ' / .8)');
      V.cont.appendChild(p);
      animar(p, [{ transform: 'translate(0px, 0px) scale(1)', opacity: .95 }, { transform: 'translate(' + rnd(-10, 10) + 'px, ' + rnd(16, 38) + 'px) scale(.2)', opacity: 0 }], { duration: rnd(800, 1300) * (extra || 1), easing: 'cubic-bezier(0, 0, .58, 1)', fill: 'forwards' }, () => p.remove());
    };

    /* Navidad · Papá Noel cruza la pantalla en trineo (9,5 s): cascabeles todo el camino, un «¡jo, jo, jo!» a mitad de camino y un regalo que cae dejando chispas */
    const santa = V => {
      const dir = V.opc.dir || (Math.random() < .5 ? 1 : -1), W = Math.round(entre(208, 400, Math.min(innerWidth * .6, innerHeight * .8))), H = W * 112 / 400, y = Math.round(innerHeight * rnd(.09, .2)), D = 9500;
      const x0 = dir > 0 ? -W : innerWidth, x1 = dir > 0 ? innerWidth : -W;
      const el = poner(V, hacer('div', 'position:absolute;left:0;top:' + y + 'px;width:' + W + 'px;will-change:transform'));
      el.innerHTML = '<div class="z18-evt-bob"><div style="transform:scaleX(' + dir + ')">' + SANTA + '</div></div>';
      const aX = V.animar(el, [{ transform: 'translateX(' + x0 + 'px)' }, { transform: 'translateX(' + x1 + 'px)' }], { duration: D, easing: 'linear', fill: 'forwards' }, V.terminar);
      V.animar(el.firstChild, [{ transform: 'translateY(0px) rotate(0deg)' }, { transform: 'translateY(-16px) rotate(' + -3 * dir + 'deg)', offset: .2 }, { transform: 'translateY(5px) rotate(' + 2 * dir + 'deg)', offset: .45 },
        { transform: 'translateY(-12px) rotate(' + -2 * dir + 'deg)', offset: .7 }, { transform: 'translateY(0px) rotate(0deg)' }], { duration: D, easing: 'cubic-bezier(.42, 0, .58, 1)', fill: 'forwards' });
      let ult = 0, hablo = false, solto = false;
      V.tmrs.push(setInterval(() => {
        if (!aX) return;
        const p = entre(0, 1, (aX.currentTime || 0) / D), x = x0 + (x1 - x0) * p, centro = x + W / 2, cola = x + (dir > 0 ? W * .03 : W * .97), cols = ['255 210 90', '255 255 255', '255 90 90'];
        if (p > .05 && p < .95) { estela(V, cola, y + H * .62, cols); if (Math.random() < .5) estela(V, cola, y + H * .6, cols); }
        if (p > .08 && p < .92 && performance.now() - ult > 520) { ult = performance.now(); tocar('cascabeles', { pan: panEn(centro) }); }
        if (!hablo && p > .42) { hablo = true; tocar('jojojo', { pan: panEn(centro) }); }
        if (!solto && p > .6) {                                                                         // el regalo cae del trineo
          solto = true;
          const gx = x + W * (dir > 0 ? .3 : .7), gy = y + H * .5, caida = entre(120, 240, innerHeight * .28);
          const g = poner(V, hacer('span', 'position:absolute;left:' + gx + 'px;top:' + gy + 'px;margin:-.75rem 0 0 -.75rem;font:normal 1.5rem/1 sans-serif', '🎁'));
          V.animar(g, [{ transform: 'translate(0px, 0px) rotate(0deg) scale(.6)', opacity: 1 }, { transform: 'translate(' + dir * 16 + 'px, ' + caida * .55 + 'px) rotate(' + dir * 200 + 'deg) scale(1)', opacity: 1, offset: .6 },
            { transform: 'translate(' + dir * 24 + 'px, ' + caida + 'px) rotate(' + dir * 380 + 'deg) scale(.9)', opacity: 0 }], { duration: 1400, easing: 'cubic-bezier(.4, 0, .9, .6)', fill: 'forwards' },
            () => { particulas(gx + dir * 24, gy + caida, { n: 16, vel: [30, 90], tam: [2.5, 5], grav: 60, vida: 900, en: V.cont }); g.remove(); tocar('regalo', { pan: panEn(gx) }); });
        }
      }, 100));
    };

    /* Año Nuevo · una bengala escribe el año que viene en el aire, dígito por dígito, y chisporrotea (el año se calcula solo: de julio a diciembre es el siguiente, así también sale «2027» si se prueba con ?evento=anionuevo antes de diciembre) */
    const bengala = V => {
      const d = new Date(Date.now() - 3 * 3600e3), txt = String(d.getUTCFullYear() + (d.getUTCMonth() >= 6 ? 1 : 0)), n = txt.length;
      const libre = innerWidth / 2 - 104 - 40 - 24, aLado = libre >= 190;                                  // en pantalla ancha escribe en el cielo, a un costado del logo (un lado cada vez); en el celular, centrado sobre el logo
      const W = aLado ? Math.round(Math.min(400, libre)) : Math.round(entre(190, 330, innerWidth * .62)), y = Math.round(innerHeight * (aLado ? rnd(.1, .18) : rnd(.12, .18))), cols = ['255 236 160', '255 255 255', '255 190 70'];
      const x = aLado ? Math.round(innerWidth / 2 + (visita.n % 2 ? 1 : -1) * (144 + libre / 2) - W / 2) : Math.round((innerWidth - W) / 2);
      let s = '<svg data-anio="' + txt + '" viewBox="-6 -8 ' + (n * 46 + 6) + ' 70" style="display:block;width:100%;height:auto;overflow:visible" focusable="false" aria-hidden="true"><defs><radialGradient id="z18-evt-chispa"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".35" stop-color="#ffd86b" stop-opacity=".7"/><stop offset="1" stop-color="#ffb000" stop-opacity="0"/></radialGradient></defs>';
      txt.split('').forEach((ch, i) => {
        const dd = DIGITOS[ch] || DIGITOS['0'], pl = 'pathLength="1" fill="none" stroke-linecap="round" stroke-linejoin="round"';
        s += '<g class="z18-evt-trazo" transform="translate(' + i * 46 + ' 0)" style="stroke-dasharray:1;stroke-dashoffset:1"><path ' + pl + ' d="' + dd + '" stroke="#1a0f2e" stroke-opacity=".4" stroke-width="7"/><path ' + pl + ' d="' + dd + '" stroke="#ffb82e" stroke-width="3.6"/><path ' + pl + ' d="' + dd + '" stroke="#fff6d8" stroke-width="1.4"/></g>';
      });
      const caja = poner(V, hacer('div', 'position:absolute;top:' + y + 'px;left:' + x + 'px;width:' + W + 'px;will-change:transform,opacity'));
      caja.innerHTML = s + '<circle class="z18-evt-punta" r="9" fill="url(#z18-evt-chispa)" cx="-50" cy="-50"/></svg>';
      const svg = caja.firstChild, trazos = Array.prototype.slice.call(svg.querySelectorAll('.z18-evt-trazo')), punta = svg.querySelector('.z18-evt-punta');
      const largos = trazos.map(g => g.querySelector('path').getTotalLength()), DIG = 900, PASO = 1000, HOLD = n * PASO + 1700, TOTAL = HOLD + 800, t0 = performance.now();
      tocar('bengala');
      let ultChispa = 0, listoFlash = trazos.map(() => false);
      const frame = ahora => {
        if (V.hecho) return;
        const t = ahora - t0;
        let activo = -1;
        trazos.forEach((g, i) => {
          const p = entre(0, 1, (t - i * PASO) / DIG), q = easeIO(p);
          g.style.strokeDashoffset = String(1 - q);
          if (p > 0 && p < 1) activo = i;
          if (p >= 1 && !listoFlash[i]) { listoFlash[i] = true; const pa = g.querySelector('path'), m = pa.getScreenCTM(), pt = pa.getPointAtLength(largos[i]), sx = m.a * pt.x + m.c * pt.y + m.e, sy = m.b * pt.x + m.d * pt.y + m.f; particulas(sx, sy, { n: 8, vel: [26, 70], tam: [2, 4], grav: 70, vida: 800, colores: cols, en: V.cont }); }
        });
        if (activo >= 0) {                                                                              // la punta de la bengala sigue el trazo y suelta chispas
          const g = trazos[activo], pa = g.querySelector('path'), q = easeIO(entre(0, 1, (t - activo * PASO) / DIG)), pt = pa.getPointAtLength(largos[activo] * q), m = pa.getScreenCTM();
          punta.setAttribute('transform', 'translate(' + (pt.x + activo * 46) + ' ' + pt.y + ')');
          if (ahora - ultChispa > 45 && m) { ultChispa = ahora; particulas(m.a * pt.x + m.c * pt.y + m.e, m.b * pt.x + m.d * pt.y + m.f, { n: 2, vel: [18, 60], tam: [2, 3.6], grav: 90, vida: 700, colores: cols, en: V.cont }); }
        } else punta.setAttribute('transform', 'translate(-50 -50)');
        if (t < TOTAL) V.raf = requestAnimationFrame(frame); else V.terminar();
      };
      V.raf = requestAnimationFrame(frame);
      V.animar(caja, [{ transform: 'scale(1)' }, { transform: 'scale(1.07)', offset: .5 }, { transform: 'scale(1)' }], { duration: 700, delay: (n - 1) * PASO + DIG, easing: 'cubic-bezier(0, 0, .58, 1)' });
      V.animar(caja, [{ opacity: 1 }, { opacity: 1, offset: HOLD / TOTAL }, { opacity: 0 }], { duration: TOTAL, easing: 'linear', fill: 'forwards' });
    };

    /* Reyes · la estrella de Belén cruza el cielo con su cola dorada y un rastro de polvo de oro (7,5 s), con un carillón que baja con ella */
    const cometa = V => {
      const dir = V.opc.dir || (Math.random() < .5 ? 1 : -1), W = Math.round(entre(220, 420, innerWidth * .7)), y0 = Math.round(innerHeight * rnd(.08, .18)), y1 = Math.round(y0 + innerHeight * rnd(.14, .24)), D = 7500;
      const x0 = dir > 0 ? -W : innerWidth, x1 = dir > 0 ? innerWidth : -W, ang = Math.atan2(y1 - y0, innerWidth + W) * 180 / Math.PI;
      const el = poner(V, hacer('div', 'position:absolute;left:0;top:0;width:' + W + 'px;will-change:transform'));
      el.innerHTML = '<div class="z18-evt-bob" style="height:' + W * .24 + 'px"><div style="transform:scaleX(' + dir + ') rotate(' + ang.toFixed(1) + 'deg)">' + COMETA + '</div></div>';
      const aX = V.animar(el, [{ transform: 'translateX(' + x0 + 'px)' }, { transform: 'translateX(' + x1 + 'px)' }], { duration: D, easing: 'cubic-bezier(.35, .1, .65, .9)', fill: 'forwards' }, V.terminar);
      V.animar(el.firstChild, [{ transform: 'translateY(' + y0 + 'px)' }, { transform: 'translateY(' + y1 + 'px)' }], { duration: D, easing: 'cubic-bezier(.35, .1, .65, .9)', fill: 'forwards' });
      const est = el.querySelector('.z18-evt-estrella');
      V.animar(est, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 2600, iterations: Infinity });
      V.animar(el.querySelector('circle'), [{ transform: 'scale(.85)' }, { transform: 'scale(1.2)' }], { duration: 700, iterations: Infinity, direction: 'alternate', easing: 'cubic-bezier(.42, 0, .58, 1)' });
      tocar('cometa', { pan: dir * -.5 });
      V.tmrs.push(setInterval(() => {
        const r = est.getBoundingClientRect(), p = aX ? (aX.currentTime || 0) / D : 0;
        if (p > .03 && p < .97) { estela(V, r.left + r.width / 2, r.top + r.height / 2, ['255 215 100', '255 245 190', '255 190 60'], 1.5); }
      }, 90));
    };

    /* Verano · una pelota de playa entra desde arriba, rebota cinco veces cada vez más bajo (se aplasta al pegar, levanta arena y suena) y sale rodando por el costado (5,2 s) */
    const pelota = V => {
      const dir = V.opc.dir || (Math.random() < .5 ? 1 : -1), d = Math.round(entre(46, 64, innerWidth * .14)), suelo = innerHeight - d - 18, W = innerWidth, R = .52, NB = 5, h1 = entre(130, 270, innerHeight * .3);
      const X = v => (dir > 0 ? v : W - v - d);
      const bola = poner(V, hacer('div', 'position:absolute;left:0;top:0;width:' + d + 'px;height:' + d + 'px;will-change:transform')), mid = hacer('div', 'width:100%;height:100%;will-change:transform'), sq = hacer('div', 'position:relative;width:100%;height:100%;transform-origin:50% 100%');
      const cara = hacer('i', 'position:absolute;left:0;top:0;width:100%;height:100%;border-radius:50%;background:conic-gradient(#ff4d4d 0 60deg, #fff 60deg 120deg, #38bdf8 120deg 180deg, #fff 180deg 240deg, #ffd23f 240deg 300deg, #fff 300deg 360deg);box-shadow:inset -5px -7px 12px rgb(0 0 0 / .25), 0 3px 8px rgb(0 0 0 / .3)');
      const brillo = hacer('i', 'position:absolute;left:0;top:0;width:100%;height:100%;border-radius:50%;background:radial-gradient(circle at 32% 26%, rgb(255 255 255 / .75), transparent 36%)');
      sq.appendChild(cara); sq.appendChild(brillo); mid.appendChild(sq); bola.appendChild(mid);
      // la línea de tiempo: caída de entrada, cinco rebotes (cada uno dura menos y llega menos alto) y la salida rodando
      const Tb = 1250, ENTRADA = 700, tramos = [], aterrizajes = [];
      let t = ENTRADA;
      aterrizajes.push({ t, k: 0 });
      for (let k = 1; k <= NB; k++) { const T = Tb * Math.sqrt(Math.pow(R, k - 1)); tramos.push({ ini: t, T, h: h1 * Math.pow(R, k - 1) }); t += T; aterrizajes.push({ t, k }); }
      const SALIDA = 900, D = t + SALIDA, xs = aterrizajes.map((a, i) => W * (.13 + i * .14));
      const ky = [{ transform: 'translateY(' + (-d - 10) + 'px)', offset: 0, easing: 'cubic-bezier(.55, 0, .9, .6)' }, { transform: 'translateY(' + suelo + 'px)', offset: ENTRADA / D, easing: 'cubic-bezier(.15, .55, .4, 1)' }];
      tramos.forEach(r => { ky.push({ transform: 'translateY(' + (suelo - r.h) + 'px)', offset: (r.ini + r.T / 2) / D, easing: 'cubic-bezier(.6, 0, .85, .45)' }, { transform: 'translateY(' + suelo + 'px)', offset: (r.ini + r.T) / D, easing: 'cubic-bezier(.15, .55, .4, 1)' }); });
      ky.push({ transform: 'translateY(' + suelo + 'px)', offset: 1 });
      const kx = [{ transform: 'translateX(' + X(-d) + 'px)', offset: 0, easing: 'linear' }].concat(aterrizajes.map((a, i) => ({ transform: 'translateX(' + X(xs[i]) + 'px)', offset: a.t / D, easing: 'linear' })), [{ transform: 'translateX(' + X(W + d) + 'px)', offset: 1 }]);
      V.animar(bola, kx, { duration: D, fill: 'forwards' }, V.terminar);
      V.animar(mid, ky, { duration: D, fill: 'forwards' });
      V.animar(cara, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(' + dir * 1260 + 'deg)' }], { duration: D, easing: 'linear', fill: 'forwards' });
      const ks = [{ transform: 'scale(1, 1)', offset: 0 }];                                              // aplastarse al pegar contra el suelo
      aterrizajes.forEach(a => { const am = .24 * (1 - a.k * .13), o = a.t / D; ks.push({ transform: 'scale(1, 1)', offset: Math.max(o - .01, ks[ks.length - 1].offset) }, { transform: 'scale(' + (1 + am) + ', ' + (1 - am) + ')', offset: o }, { transform: 'scale(' + (1 - am * .3) + ', ' + (1 + am * .3) + ')', offset: Math.min(o + 90 / D, .999) }, { transform: 'scale(1, 1)', offset: Math.min(o + 170 / D, .9995) }); });
      ks.push({ transform: 'scale(1, 1)', offset: 1 });
      V.animar(sq, ks, { duration: D, fill: 'forwards' });
      aterrizajes.forEach((a, i) => V.tmrs.push(setTimeout(() => {                                         // al pegar: arena y «¡pum!» cada vez más suave
        const x = X(xs[i]) + d / 2;
        particulas(x, suelo + d, { n: 7, vel: [30, 85], ang: [-2.7, -.45], tam: [2, 4.5], grav: 140, vida: 600, colores: ['255 224 160', '255 255 255', '240 190 120'], en: V.cont });
        tocar('rebote', { pan: panEn(x), vol: .35 + .65 * Math.pow(.72, a.k) });
      }, a.t)));
    };

    /* Carnaval · pasa la comparsa: la máscara al frente y los tambores detrás, saltando al ritmo, con confeti y el compás de tambores sonando (9,6 s = cuatro compases) */
    const comparsa = V => {
      const dir = V.opc.dir || (Math.random() < .5 ? 1 : -1), S = Math.round(entre(30, 44, innerWidth * .09)), y = Math.round(innerHeight - S * 1.3 - 12), D = 9600;
      const orden = ['🎭', '🪘', '🪘', '🥁', '🎺'], lista = dir > 0 ? orden.slice().reverse() : orden, ancho = Math.round(S * 1.2 * orden.length);
      const x0 = dir > 0 ? -ancho : innerWidth, x1 = dir > 0 ? innerWidth : -ancho;
      const fila = poner(V, hacer('div', 'position:absolute;left:0;top:' + y + 'px;display:flex;gap:.2em;font:normal ' + S + 'px/1 sans-serif;will-change:transform'));
      lista.forEach((emo, i) => {
        const salto = hacer('span', 'display:block;will-change:transform'), giro = hacer('span', 'display:block', emo);
        salto.appendChild(giro); fila.appendChild(salto);
        V.animar(salto, [{ transform: 'translateY(0px)' }, { transform: 'translateY(' + -S * .42 + 'px)' }], { duration: 300, iterations: Infinity, direction: 'alternate', delay: -i * 70, easing: 'cubic-bezier(.3, .7, .5, 1)' });
        V.animar(giro, [{ transform: 'rotate(-8deg)' }, { transform: 'rotate(8deg)' }], { duration: 600, iterations: Infinity, direction: 'alternate', delay: -i * 110, easing: 'cubic-bezier(.42, 0, .58, 1)' });
      });
      const aX = V.animar(fila, [{ transform: 'translateX(' + x0 + 'px)' }, { transform: 'translateX(' + x1 + 'px)' }], { duration: D, easing: 'linear', fill: 'forwards' }, V.terminar);
      const xAhora = () => x0 + (x1 - x0) * entre(0, 1, ((aX && aX.currentTime) || 0) / D), frente = () => xAhora() + (dir > 0 ? ancho : 0);
      tocar('pito', { pan: panEn(frente()) });
      [0, 2400, 4800, 7200].forEach(ms => V.tmrs.push(setTimeout(() => tocar('ritmo', { pan: panEn(xAhora() + ancho / 2) }), ms)));        // un compás cada 2,4 s
      V.tmrs.push(setInterval(() => particulas(frente(), y + S * .3, { n: 7, forma: 'confeti', vel: [40, 120], ang: [-2.8, -.35], tam: [6, 11], grav: 240, vida: 1500, rot: 480, en: V.cont }), 800));
    };

    /* Nochebuena · Papá Noel sobre la luna (12,4 s): sale una luna enorme sobre un cielo oscuro con estrellas y el trineo, dibujado en silueta (el mismo de Navidad, con la nariz de Rodolfo encendida),
       la cruza despacio de lado a lado en un arco, con cascabeles, un «¡jo, jo, jo!» justo en el centro y «Noche de paz» en caja de música. Todo pasa por la capa de visitantes: no recibe toques. */
    const SILUETA = SANTA.replace(/(fill|stroke)="#(?!ff2b2b)[0-9a-f]{3,6}"/gi, '$1="#0a0e2c"');            // el dibujo de Navidad con todos los colores en azul noche (menos la nariz)
    const santaLuna = V => {
      const T = 12400, INI = 700, VUELO = 10800, dir = V.opc.dir || (Math.random() < .5 ? 1 : -1);
      const D = Math.round(entre(170, 300, innerWidth * .5)), cx = Math.round(innerWidth * rnd(.4, .6)), cy = Math.round(entre(D / 2 + 70, innerHeight * .42, innerHeight * .3));
      const W = Math.round(D * .8), H = W * 112 / 400, lado = D * 3.4;
      const x0 = dir > 0 ? -W : innerWidth, x1 = dir > 0 ? innerWidth : -W, yIni = cy - H / 2 + D * .16, arco = D * .3;
      const escena = poner(V, hacer('div', 'position:absolute;left:0;top:0;width:100%;height:100%;opacity:0;will-change:opacity'));
      escena.setAttribute('data-pieza', 'escena');
      const cielo = hacer('i', 'position:absolute;left:' + (cx - lado / 2) + 'px;top:' + (cy - lado / 2) + 'px;width:' + lado + 'px;height:' + lado + 'px;background:radial-gradient(circle closest-side, rgb(6 11 38 / .78) 0, rgb(8 14 46 / .66) 36%, rgb(8 14 46 / .3) 58%, transparent 72%)');
      cielo.setAttribute('data-pieza', 'cielo');
      const luna = hacer('i', 'position:absolute;left:' + (cx - D / 2) + 'px;top:' + (cy - D / 2) + 'px;width:' + D + 'px;height:' + D + 'px;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 38% 34%, #fffdf0 0, #f7efcf 38%, #e8dcae 70%, #d6c88f 100%);'
        + 'box-shadow:0 0 ' + Math.round(D * .18) + 'px ' + Math.round(D * .04) + 'px rgb(255 244 200 / .55), inset ' + -Math.round(D * .05) + 'px ' + -Math.round(D * .06) + 'px ' + Math.round(D * .1) + 'px rgb(150 130 70 / .25)');
      luna.setAttribute('data-pieza', 'luna');
      [[32, 30, 22], [62, 24, 14], [70, 56, 24], [38, 66, 16], [52, 46, 10], [22, 54, 12], [80, 34, 9]].forEach(([x, y, s]) => {                // los cráteres: manchas más oscuras y suaves
        luna.appendChild(hacer('i', 'position:absolute;left:' + (x - s / 2) + '%;top:' + (y - s / 2) + '%;width:' + s + '%;height:' + s + '%;border-radius:50%;background:radial-gradient(circle at 36% 34%, rgb(176 156 106 / .34), rgb(200 182 130 / .22) 60%, transparent 72%)'));
      });
      escena.appendChild(cielo); escena.appendChild(luna);
      for (let i = 0; i < 14; i++) {                                                                      // estrellitas alrededor de la luna
        const a = rnd(0, 6.2832), r = D * rnd(.62, 1.18), s = rnd(2, 4), e = hacer('i', 'position:absolute;left:' + entre(4, innerWidth - 4, cx + r * Math.cos(a)) + 'px;top:' + entre(60, innerHeight - 4, cy + r * Math.sin(a)) + 'px;width:' + s + 'px;height:' + s + 'px;border-radius:50%;background:#fff;box-shadow:0 0 6px rgb(255 255 255 / .9)');
        escena.appendChild(e);
        V.animar(e, [{ opacity: .25, transform: 'scale(.7)' }, { opacity: 1, transform: 'scale(1.3)' }], { duration: rnd(900, 2000), delay: -rnd(0, 1500), iterations: Infinity, direction: 'alternate', easing: 'cubic-bezier(.42, 0, .58, 1)' });
      }
      const trineo = hacer('div', 'position:absolute;left:0;top:0;width:' + W + 'px;will-change:transform');
      trineo.setAttribute('data-pieza', 'santa');
      const sube = hacer('div', 'will-change:transform'), giro = hacer('div', 'will-change:transform');
      giro.className = 'z18-evt-bob';
      giro.innerHTML = '<div style="transform:scaleX(' + dir + ');filter:' + SOMBRA + '(0 0 3px rgb(255 240 190 / .55))">' + SILUETA + '</div>';       // un filo de luz tibia para que se la vea también sobre el cielo oscuro
      sube.appendChild(giro); trineo.appendChild(sube); escena.appendChild(trineo);
      const aX = V.animar(trineo, [{ transform: 'translateX(' + x0 + 'px)' }, { transform: 'translateX(' + x1 + 'px)' }], { duration: VUELO, delay: INI, easing: 'linear', fill: 'both' });
      const ky = [], kr = [];
      for (let i = 0; i <= 12; i++) {                                                                      // el arco: sube hasta el centro de la luna y baja del otro lado (y el trineo se inclina con la pendiente)
        const p = i / 12;
        ky.push({ transform: 'translateY(' + (yIni - arco * Math.sin(Math.PI * p)).toFixed(1) + 'px)', offset: p });
        kr.push({ transform: 'rotate(' + (-dir * 9 * Math.cos(Math.PI * p)).toFixed(2) + 'deg)', offset: p });
      }
      V.animar(sube, ky, { duration: VUELO, delay: INI, easing: 'linear', fill: 'both' });
      V.animar(giro, kr, { duration: VUELO, delay: INI, easing: 'linear', fill: 'both' });
      V.animar(escena, [{ opacity: 0 }, { opacity: 1, offset: INI / T }, { opacity: 1, offset: 1 - 900 / T }, { opacity: 0 }], { duration: T, easing: 'linear', fill: 'forwards' }, V.terminar);
      tocar('luna', { pan: panEn(cx) * .5 });
      let ult = 0, cantoMelodia = false, hablo = false;
      V.tmrs.push(setInterval(() => {
        const t = aX ? aX.currentTime || 0 : 0, p = entre(0, 1, (t - INI) / VUELO), x = x0 + (x1 - x0) * p, centro = x + W / 2, cola = x + (dir > 0 ? W * .03 : W * .97);
        const yAhora = yIni - arco * Math.sin(Math.PI * p) + H * .62, cols = ['255 230 150', '255 255 255', '255 120 120'];
        if (p > .04 && p < .96) { estela(V, cola, yAhora, cols, 1.2); if (Math.random() < .5) estela(V, cola, yAhora - 3, cols, 1.2); }
        if (p > .06 && p < .94 && performance.now() - ult > 520) { ult = performance.now(); tocar('cascabeles', { pan: panEn(centro) }); }
        if (!cantoMelodia && Math.abs(centro - cx) < D * .5 + W * .3) { cantoMelodia = true; tocar('melodia', { pan: panEn(cx) * .5 }); }
        if (!hablo && (dir > 0 ? centro > cx : centro < cx)) { hablo = true; tocar('jojojo', { pan: panEn(centro) }); }
      }, 100));
    };

    /* Navidad nueva · Papá Noel pasa en su moto de reparto (10,8 s): cruza la pantalla por abajo, sobre un camino de nieve, con la caja «Z18» atrás, el faro prendido, las ruedas girando, el pompón del gorro
       al viento y nieve que levanta la rueda. En el centro salta una lomita de nieve («¡Jo, jo, jo!» en el aire) y la caja suelta un regalo que cae adelante. Suena «Jingle Bells» en celesta (de a dos
       compases, justo a tiempo), cascabeles, el motorcito y una bocina al entrar. Pasa por la capa de visitantes: no recibe toques. */
    const MOTO = `<svg viewBox='0 0 300 190' focusable='false' aria-hidden='true' style='display:block;width:100%;height:auto;overflow:visible'><defs><linearGradient id='z18-evt-haz' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#fff4b8' stop-opacity='.75'/><stop offset='1' stop-color='#fff4b8' stop-opacity='0'/></linearGradient><radialGradient id='z18-evt-faro'><stop offset='0' stop-color='#fff' stop-opacity='1'/><stop offset='.45' stop-color='#ffe58a' stop-opacity='.8'/><stop offset='1' stop-color='#ffd24d' stop-opacity='0'/></radialGradient></defs><path d='M222 100L360 58L360 148Z' fill='url(#z18-evt-haz)' class='z18-evt-haz'/><ellipse cx='150' cy='174' rx='118' ry='5' fill='rgba(20,30,60,.28)'/><circle cx='60' cy='147' r='25' fill='#1c1b24'/><circle cx='60' cy='147' r='25' fill='none' stroke='#3a3946' stroke-width='2.4' stroke-dasharray='4 3'/><circle cx='60' cy='147' r='15' fill='#e9ecf3'/><circle cx='60' cy='147' r='15' fill='none' stroke='#b9bfcd' stroke-width='1.4'/><g class='z18-evt-rueda' style='transform-origin:60px 147px'><path d='M60 147L73 147' stroke='#9aa1b0' stroke-width='2' stroke-linecap='round'/><path d='M60 147L64 159.4' stroke='#9aa1b0' stroke-width='2' stroke-linecap='round'/><path d='M60 147L49.5 154.6' stroke='#9aa1b0' stroke-width='2' stroke-linecap='round'/><path d='M60 147L49.5 139.4' stroke='#9aa1b0' stroke-width='2' stroke-linecap='round'/><path d='M60 147L64 134.6' stroke='#9aa1b0' stroke-width='2' stroke-linecap='round'/><circle cx='60' cy='147' r='4.6' fill='#7c8294'/><circle cx='69' cy='147' r='1.8' fill='#d62839'/></g><circle cx='238' cy='147' r='25' fill='#1c1b24'/><circle cx='238' cy='147' r='25' fill='none' stroke='#3a3946' stroke-width='2.4' stroke-dasharray='4 3'/><circle cx='238' cy='147' r='15' fill='#e9ecf3'/><circle cx='238' cy='147' r='15' fill='none' stroke='#b9bfcd' stroke-width='1.4'/><g class='z18-evt-rueda' style='transform-origin:238px 147px'><path d='M238 147L251 147' stroke='#9aa1b0' stroke-width='2' stroke-linecap='round'/><path d='M238 147L242 159.4' stroke='#9aa1b0' stroke-width='2' stroke-linecap='round'/><path d='M238 147L227.5 154.6' stroke='#9aa1b0' stroke-width='2' stroke-linecap='round'/><path d='M238 147L227.5 139.4' stroke='#9aa1b0' stroke-width='2' stroke-linecap='round'/><path d='M238 147L242 134.6' stroke='#9aa1b0' stroke-width='2' stroke-linecap='round'/><circle cx='238' cy='147' r='4.6' fill='#7c8294'/><circle cx='247' cy='147' r='1.8' fill='#d62839'/></g><path d='M26 150C22 112 52 92 94 94L134 96C150 104 152 124 150 140L132 142L130 128C100 126 80 132 76 150Z' fill='#d62839' stroke='#a21a2b' stroke-width='2' stroke-linejoin='round'/><path d='M40 122C60 108 92 106 126 112' fill='none' stroke='#fff' stroke-width='3' stroke-linecap='round' opacity='.85'/><path d='M118 140L206 140C214 140 216 128 210 124L200 116L196 130L130 130Z' fill='#d62839' stroke='#a21a2b' stroke-width='2' stroke-linejoin='round'/><path d='M196 128C190 108 196 88 208 78L226 82C220 98 224 116 232 136L216 144C212 140 206 134 196 128Z' fill='#d62839' stroke='#a21a2b' stroke-width='2' stroke-linejoin='round'/><path d='M222 84L240 138' stroke='#c7ccd8' stroke-width='5' stroke-linecap='round'/><path d='M222 84L240 138' stroke='#8d93a3' stroke-width='1.4' stroke-linecap='round'/><path d='M204 76L228 70L238 74' fill='none' stroke='#1f1b22' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'/><rect x='64' y='86' width='62' height='11' rx='5.5' fill='#1f1b22'/><path d='M70 88H120' stroke='#6a6574' stroke-width='1.4' stroke-linecap='round'/><ellipse cx='217' cy='101' rx='7.4' ry='8.6' fill='#fff8d6' stroke='#1f1b22' stroke-width='1.6'/><circle cx='217' cy='101' r='13' fill='url(#z18-evt-faro)' class='z18-evt-faro' style='transform-origin:217px 101px'/><g class='z18-evt-caja'><path d='M14 98L14 50L74 50L74 98Z' fill='#f6c945' stroke='#a8760e' stroke-width='2' stroke-linejoin='round'/><path d='M44 50V98M14 74H74' stroke='#d62839' stroke-width='5'/><path d='M14 54H74' stroke='#fff' stroke-width='1.6' opacity='.6'/><path d='M44 50Q28 30 32 44Z M44 50Q60 30 56 44Z' fill='#d62839' stroke='#a21a2b' stroke-width='1.4'/><circle cx='44' cy='49' r='3.6' fill='#d62839' stroke='#a21a2b' stroke-width='1.4'/><rect x='20' y='56' width='20' height='15' rx='2' fill='#fff7e0'/><text x='30' y='68' text-anchor='middle' font-family='Bebas Neue,Impact,sans-serif' font-size='14' fill='#a21a2b'>Z18</text></g><path d='M118 112C132 112 150 118 160 130L166 144L150 146L142 136L118 128Z' fill='#a21a2b' stroke='#7a1220' stroke-width='1.6' stroke-linejoin='round'/><path d='M146 138L168 136C176 136 180 144 176 150L148 150Z' fill='#1f1b22'/><path d='M142 134L166 132' stroke='#fff' stroke-width='5' stroke-linecap='round'/><path d='M96 94C96 66 108 54 124 54C142 54 148 68 146 94Z' fill='#d62839' stroke='#a21a2b' stroke-width='2' stroke-linejoin='round'/><path d='M96 90C110 96 134 96 147 90' stroke='#fff' stroke-width='7' stroke-linecap='round' fill='none'/><rect x='96' y='80' width='52' height='6.4' fill='#1f1b22' transform='rotate(2 122 83)'/><rect x='116' y='79' width='11' height='8.6' rx='1.2' fill='#f6c945' stroke='#a8760e' stroke-width='1'/><path d='M134 64C150 64 172 70 200 76' stroke='#d62839' stroke-width='11' stroke-linecap='round' fill='none'/><path d='M134 64C150 64 172 70 200 76' stroke='#a21a2b' stroke-width='1.4' stroke-linecap='round' fill='none' opacity='.5'/><circle cx='146.5' cy='65.6' r='6.2' fill='#fff'/><circle cx='208' cy='77.6' r='7.4' fill='#1f1b22'/><circle cx='134' cy='40' r='13' fill='#ffd9b8'/><path d='M122 44C122 66 148 68 150 40C142 52 130 52 122 44Z' fill='#fff'/><path d='M126 49C134 54 144 53 150 46' stroke='#e6dcc8' stroke-width='1' fill='none'/><circle cx='137' cy='38' r='2.2' fill='#1f1b22'/><path d='M128 38H148' stroke='#1f1b22' stroke-width='2.6' stroke-linecap='round'/><ellipse cx='141' cy='38.4' rx='7' ry='5' fill='#2b2b3a' opacity='.82'/><path d='M126 36L116 33' stroke='#1f1b22' stroke-width='2' stroke-linecap='round'/><circle cx='145' cy='44' r='3' fill='#f0a38d' opacity='.7'/><path d='M120 36C118 18 136 10 150 20C154 26 150 34 148 36Z' fill='#d62839' stroke='#a21a2b' stroke-width='1.6' stroke-linejoin='round'/><path d='M118 36C128 30 142 30 150 35' stroke='#fff' stroke-width='6' stroke-linecap='round' fill='none'/><g class='z18-evt-pompon' style='transform-origin:122px 22px'><path d='M122 22C108 22 102 32 100 44' fill='none' stroke='#d62839' stroke-width='8' stroke-linecap='round'/><circle cx='99' cy='47' r='7.2' fill='#fff'/></g></svg>`;
    const santaMoto = V => {
      const T = 10800, INI = 300, VUELO = 9800, SALTA = .36, CIMA = .49, CAE = .62, NEGRA = .29, ARRANQUE = .45, dir = V.opc.dir || (Math.random() < .5 ? 1 : -1);          // SALTA / CIMA / CAE: en qué punto del recorrido (0…1) despega, llega a lo más alto y aterriza
      const W = Math.round(entre(176, 290, innerWidth * .46)), H = W * 190 / 300, suelo = innerHeight - 22, y = Math.round(suelo - H * 172 / 190);
      const x0 = dir > 0 ? -W : innerWidth, x1 = dir > 0 ? innerWidth : -W, cx = Math.round(innerWidth / 2);
      const claro = document.documentElement.getAttribute('data-theme') === 'light', nieve = claro ? '168 198 228' : '255 255 255', brillo = claro ? '110 150 200 / .55' : '190 220 255 / .75';          // en tema claro la nieve del camino va azul hielo (blanca no se vería sobre el fondo crema)
      const escena = poner(V, hacer('div', 'position:absolute;left:0;top:0;width:100%;height:100%;opacity:0;will-change:opacity'));
      escena.setAttribute('data-pieza', 'escena');
      escena.appendChild(hacer('i', 'position:absolute;left:0;right:0;top:' + (suelo - 1) + 'px;height:7px;border-radius:4px;background:linear-gradient(90deg, transparent, rgb(' + nieve + ' / .92) 9%, rgb(' + nieve + ' / .92) 91%, transparent);box-shadow:0 0 10px rgb(' + brillo + ')'));
      const lomita = hacer('i', 'position:absolute;left:' + (cx - 34) + 'px;top:' + (suelo - 13) + 'px;width:68px;height:18px;border-radius:50% 50% 0 0;background:linear-gradient(' + (claro ? '#cfe1f3, #a9c5e2' : '#fff, #e6f0fb') + ');box-shadow:0 0 10px rgb(' + brillo + ')');
      lomita.setAttribute('data-pieza', 'lomita');
      escena.appendChild(lomita);
      const moto = hacer('div', 'position:absolute;left:0;top:' + y + 'px;width:' + W + 'px;will-change:transform');
      moto.setAttribute('data-pieza', 'moto');
      const sube = hacer('div', 'will-change:transform'), giro = hacer('div', 'will-change:transform');
      giro.innerHTML = '<div style="transform:scaleX(' + dir + ')">' + MOTO + '</div>';
      if (dir < 0) { const rotulo = giro.querySelector('text'); if (rotulo) rotulo.setAttribute('transform', 'translate(60 0) scale(-1 1)'); }          // el «Z18» de la caja está centrado en x = 30: se espeja sobre su propio centro y así se lee derecho
      sube.appendChild(giro); moto.appendChild(sube);
      const globo = hacer('div', 'position:absolute;left:' + ((dir > 0 ? .45 : .55) * 100) + '%;top:-' + Math.round(H * .13) + 'px;transform:translate(-50%, 0) scale(.4);opacity:0;white-space:nowrap;padding:.22rem .6rem;border-radius:.8rem;background:#fff;color:#c1121f;font:400 1.05rem/1.1 \'Bebas Neue\', sans-serif;letter-spacing:.05em;box-shadow:0 2px 10px rgb(0 0 0 / .35)', '¡Jo, jo, jo!');
      globo.setAttribute('data-pieza', 'globo');                                                            // el globo sale sobre la cabeza de Papá Noel (45 % del ancho si mira a la derecha, 55 % si mira a la izquierda)
      globo.appendChild(hacer('i', 'position:absolute;left:calc(50% - 5px);bottom:-4px;width:10px;height:10px;background:#fff;transform:rotate(45deg)'));
      moto.appendChild(globo);
      escena.appendChild(moto);
      const aX = V.animar(moto, [{ transform: 'translateX(' + x0 + 'px)' }, { transform: 'translateX(' + x1 + 'px)' }], { duration: VUELO, delay: INI, easing: 'linear', fill: 'both' });
      V.animar(giro, [{ transform: 'translateY(0px) rotate(0deg)' }, { transform: 'translateY(' + -Math.max(1.5, H * .012) + 'px) rotate(' + -.7 * dir + 'deg)' }], { duration: 330, iterations: Infinity, direction: 'alternate', easing: 'cubic-bezier(.45, 0, .55, 1)' });       // la suspensión: sube y baja sin parar
      const anima = (sel, frames, opc) => Array.prototype.forEach.call(moto.querySelectorAll(sel), e => V.animar(e, frames, opc));                // los detalles del dibujo: ruedas, pompón, haz y halo del faro, caja (cada pieza trae su centro de giro en el SVG)
      const suave = 'cubic-bezier(.45, 0, .55, 1)';
      anima('.z18-evt-rueda', [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 520, iterations: Infinity });
      anima('.z18-evt-pompon', [{ transform: 'rotate(-7deg)' }, { transform: 'rotate(9deg)' }], { duration: 280, iterations: Infinity, direction: 'alternate', easing: suave });
      anima('.z18-evt-haz', [{ opacity: .7 }, { opacity: 1 }], { duration: 650, iterations: Infinity, direction: 'alternate', easing: suave });
      anima('.z18-evt-faro', [{ transform: 'scale(.9)' }, { transform: 'scale(1.18)' }], { duration: 650, iterations: Infinity, direction: 'alternate', easing: suave });
      anima('.z18-evt-caja', [{ transform: 'translateY(0px)' }, { transform: 'translateY(-1.6px)' }], { duration: 330, delay: -120, iterations: Infinity, direction: 'alternate', easing: suave });
      const alto = Math.round(H * .32);                                                                      // el salto: despega al llegar a la lomita, sube con la nariz arriba y cae un poco picado
      V.animar(sube, [{ transform: 'translateY(0px) rotate(0deg)', offset: 0 }, { transform: 'translateY(0px) rotate(0deg)', offset: SALTA, easing: 'cubic-bezier(.2, .7, .4, 1)' },
        { transform: 'translateY(' + -alto + 'px) rotate(' + -dir * 8 + 'deg)', offset: CIMA, easing: 'cubic-bezier(.6, 0, .9, .5)' }, { transform: 'translateY(0px) rotate(' + dir * 3 + 'deg)', offset: CAE },
        { transform: 'translateY(0px) rotate(0deg)', offset: CAE + .04 }, { transform: 'translateY(0px) rotate(0deg)', offset: 1 }], { duration: VUELO, delay: INI, easing: 'linear', fill: 'both' });
      V.animar(globo, [{ opacity: 0, transform: 'translate(-50%, 0) scale(.4)' }, { opacity: 1, transform: 'translate(-50%, -4px) scale(1.08)', offset: .16 }, { opacity: 1, transform: 'translate(-50%, -4px) scale(1)', offset: .8 }, { opacity: 0, transform: 'translate(-50%, -10px) scale(.9)' }],
        { duration: 1700, delay: INI + VUELO * CIMA - 150, easing: 'cubic-bezier(.3, .8, .4, 1)', fill: 'both' });
      V.animar(escena, [{ opacity: 0 }, { opacity: 1, offset: INI / T }, { opacity: 1, offset: 1 - 800 / T }, { opacity: 0 }], { duration: T, easing: 'linear', fill: 'forwards' }, V.terminar);
      const polvo = (px, py, atras, grande) => {                                                              // nieve que levanta la rueda (y humo del escape): se aleja hacia atrás y se apaga
        if (V.cont.childElementCount > 120) return;
        const t = grande ? rnd(7, 12) : rnd(2.5, 5), c = claro ? (grande ? '196 212 232' : uno(['176 204 232', '150 184 222'])) : (grande ? '235 240 250' : uno(['255 255 255', '215 232 255']));
        const p = hacer('i', 'position:absolute;left:' + px + 'px;top:' + py + 'px;width:' + t + 'px;height:' + t + 'px;margin:' + (-t / 2) + 'px 0 0 ' + (-t / 2) + 'px;border-radius:50%;background:rgb(' + c + ');opacity:' + (grande ? .55 : .9));
        V.cont.appendChild(p);
        animar(p, [{ transform: 'translate(0px, 0px) scale(1)', opacity: grande ? .5 : .9 }, { transform: 'translate(' + atras * rnd(22, 58) + 'px, ' + (grande ? -rnd(8, 26) : -rnd(4, 22)) + 'px) scale(' + (grande ? 2.2 : .5) + ')', opacity: 0 }], { duration: rnd(650, 1100), easing: 'cubic-bezier(0, 0, .58, 1)', fill: 'forwards' }, () => p.remove());
      };
      const pxMs = (x1 - x0) / VUELO;                                                                         // lo que avanza por milisegundo
      let ult = 0, ultMotor = 0, hablo = false, solto = false, bocino = false, frase = 0;
      V.tmrs.push(setInterval(() => {
        if (!aX) return;
        const seg = Math.max(0, ((aX.currentTime || 0) - INI) / 1000), p = entre(0, 1, seg * 1000 / VUELO), x = x0 + (x1 - x0) * p, centro = x + W / 2, rueda = x + W * (dir > 0 ? .2 : .8), escape = x + W * (dir > 0 ? .07 : .93), ahora = performance.now();
        if (p > .02 && p < .98) {
          if (p < SALTA || p > CAE) { polvo(rueda, suelo - 3, -dir, false); if (Math.random() < .6) polvo(rueda, suelo - 3, -dir, false); }   // en el aire la rueda no levanta nieve
          if (Math.random() < .55) polvo(escape, y + H * .78, -dir, true);
        }
        if (!bocino && p > .06) { bocino = true; tocar('bocina', { pan: panEn(centro) }); }
        while (frase < 4 && seg >= ARRANQUE + frase * 8 * NEGRA - .3) {                                       // «Jingle Bells» de a dos compases, cada frase agendada .3 s antes (así el ritmo no depende del reloj de la pantalla)
          tocar('melodia', { pan: panEn(centro) * .6, frase, en: Math.max(0, ARRANQUE + frase * 8 * NEGRA - seg) });
          frase++;
        }
        if (p > .04 && p < .97 && ahora - ultMotor > 430) { ultMotor = ahora; tocar('moto', { pan: panEn(centro), pan2: panEn(centro + pxMs * 430) }); }
        if (p > .08 && p < .92 && ahora - ult > 640) { ult = ahora; tocar('cascabeles', { pan: panEn(centro) }); }
        if (!hablo && p > CIMA - .005) { hablo = true; tocar('jojojo', { pan: panEn(centro) }); }
        if (!solto && p > CIMA + .01) {                                                                       // la caja suelta un regalo: sale hacia adelante en arco y cae en la nieve
          solto = true;
          const gx = x + W * (dir > 0 ? .16 : .84), gy = y + H * .26, ax = dir * Math.round(entre(130, 240, innerWidth * .3)), ay = Math.round(suelo - 12 - gy);
          const g = hacer('span', 'position:absolute;left:' + gx + 'px;top:' + gy + 'px;margin:-.85rem 0 0 -.85rem;font:normal 1.7rem/1 sans-serif;will-change:transform', '🎁');
          g.setAttribute('data-pieza', 'regalo');
          V.cont.appendChild(g); V.nodos.push(g);
          V.animar(g, [{ transform: 'translate(0px, 0px) rotate(0deg) scale(.6)', opacity: 1 }, { transform: 'translate(' + ax * .5 + 'px, ' + (-Math.round(H * .68)) + 'px) rotate(' + dir * 150 + 'deg) scale(1.1)', opacity: 1, offset: .42, easing: 'cubic-bezier(.5, 0, .9, .6)' },
            { transform: 'translate(' + ax + 'px, ' + ay + 'px) rotate(' + dir * 330 + 'deg) scale(1)', opacity: 1, offset: .86 }, { transform: 'translate(' + ax + 'px, ' + ay + 'px) rotate(' + dir * 330 + 'deg) scale(.5)', opacity: 0 }],
            { duration: 1500, easing: 'cubic-bezier(.3, .5, .6, 1)', fill: 'forwards' }, () => g.remove());
          temporizar(() => {
            if (V.hecho) return;
            particulas(gx + ax, gy + ay, { n: 18, vel: [30, 100], ang: [-3.1, -.05], tam: [2.5, 5], grav: 70, vida: 950, en: V.cont, colores: ['255 214 90', '255 90 100', '255 255 255', '90 220 140'] });
            aro(gx + ax, gy + ay, '255 214 90', 70, 620, 0, V.cont);
            tocar('regalo', { pan: panEn(gx + ax) });
          }, 1290);
        }
      }, 90));
    };

    const VISITAS = { navidad: santa, anionuevo: bengala, reyes: cometa, verano: pelota, carnaval: comparsa, nochebuena: santaLuna, navidadnueva: santaMoto };
    const lanzarVisita = (forzar, opc) => {
      if (!VISITAS[K] || visita.activa || !eventoOn() || (!forzar && (sinMovimiento() || document.hidden || hayPanel() || Date.now() < sinVisitasHasta))) return Promise.resolve(false);
      return correr(VISITAS[K], opc);
    };
    let tVisita = 0;
    const programarVisita = primera => {
      clearTimeout(tVisita);
      const h = HORARIO[K];
      if (!h || !eventoOn()) return;
      const r = primera ? h.primera : h.cada;
      tVisita = setTimeout(() => { lanzarVisita(false).then(() => programarVisita(false)); }, rnd(r[0], r[1]) * 1000);
    };

    /* ── 5 · EL BOTÓN 🔊, LA FILA DE «MI CUENTA» Y EL ARMADO ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────
       El botón (abajo a la izquierda) y la fila «Sonido del tema» de «Mi cuenta» prenden y apagan el sonido; la elección queda guardada en el aparato de cada cliente. Todo se arma cuando el tema se
       enciende (el atributo html[data-evento]) y se deshace por completo cuando se apaga: el botón, la fila, los oyentes, los visitantes y el audio. */
    const ICONO = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4z" fill="currentColor" stroke="none"/>'
      + '<path class="z18-snd-on" d="M15.6 9a4.2 4.2 0 0 1 0 6"/><path class="z18-snd-on" d="M18.4 6.4a8 8 0 0 1 0 11.2"/><path class="z18-snd-off" d="M16 9.5l5 5m0-5l-5 5"/></svg>';
    let boton = null, fila = null, hoja = null, montado = false;
    const textoEstado = () => 'Sonido del tema de ' + NOMBRE + ': ' + (quiere ? 'activado' : 'apagado');
    sincronizarUI = () => {
      if (boton) {
        boton.setAttribute('aria-pressed', quiere ? 'true' : 'false');
        boton.setAttribute('aria-label', textoEstado() + '. ' + (quiere ? 'Tocá para apagarlo' : 'Tocá para activarlo'));
        boton.title = textoEstado();
        boton.dataset.listo = listo() ? '1' : '0';
      }
      if (fila) { const i = fila.querySelector('input'); if (i) i.checked = quiere; }
    };
    const cerrarContexto = () => { const a = ac; ac = null; maestro = null; activas = 0; if (a) { a.onstatechange = null; try { a.close(); } catch (e) { /* ya estaba cerrado */ } } };
    const prenderSonido = () => {                                                                         // siempre desde un gesto del cliente (toque en el botón o en el interruptor)
      quiere = true; guardar(CLAVE_SONIDO, '1');
      if (boton) boton.classList.remove('z18-snd-nuevo');
      crearContexto();
      sincronizarUI();
      reanudar().then(ok => { sincronizarUI(); if (ok) { quitarDesbloqueo(); tocar('activar'); } else armarDesbloqueo(); });
    };
    const apagarSonido = () => { quiere = false; guardar(CLAVE_SONIDO, '0'); quitarDesbloqueo(); cerrarContexto(); sincronizarUI(); };
    const montarBoton = () => {
      if (!AC || boton) return;
      boton = hacer('button');
      boton.type = 'button'; boton.id = 'z18-snd'; boton.className = 'z18-snd'; boton.innerHTML = ICONO;
      if (leer(CLAVE_SONIDO) === null) boton.classList.add('z18-snd-nuevo');                              // la primera vez, tres latidos para que se note
      boton.onclick = () => (quiere ? apagarSonido() : prenderSonido());
      document.body.appendChild(boton);
    };
    const montarFila = () => {                                                                            // la fila de «Mi cuenta», copia de la del tema (mismo aspecto, mismo interruptor)
      const base = document.getElementById('eventoRow');
      if (!montado || !AC || fila || !base || document.getElementById('sonidoRow')) return;
      const f = base.cloneNode(true);
      f.id = 'sonidoRow'; f.hidden = false; f.removeAttribute('hidden');
      [['eventoEmoji', 'sonidoEmoji'], ['eventoNombre', 'sonidoNombre'], ['eventoToggle', 'sonidoToggle']].forEach(([viejo, nuevo]) => { const n = f.querySelector('#' + viejo); if (n) n.id = nuevo; });
      const emo = f.querySelector('#sonidoEmoji'), nom = f.querySelector('#sonidoNombre'), tog = f.querySelector('#sonidoToggle');
      if (!tog || !nom) return;
      if (emo) emo.textContent = '🔊';
      nom.textContent = 'Sonido del tema';
      tog.setAttribute('aria-labelledby', 'sonidoNombre');
      tog.checked = quiere;
      tog.onchange = e => (e.target.checked ? prenderSonido() : apagarSonido());
      base.parentNode.insertBefore(f, base.nextSibling);
      fila = f;
    };
    const alVisibilidad = () => {                                                                         // con la pestaña en segundo plano se calla; al volver, sigue
      if (!ac) return;
      if (document.hidden) { try { ac.suspend(); } catch (e) { /* nada */ } }
      else if (quiere) reanudar().then(ok => { if (!ok) armarDesbloqueo(); sincronizarUI(); });
    };
    const OYENTES = [['animationstart', alAnimacion, true], ['animationiteration', alAnimacion, true], ['click', alClic, true], ['z18-tic', alTic, false], ['z18-brindis', alBrindis, false], ['visibilitychange', alVisibilidad, false]];
    const montar = () => {
      if (montado || !eventoOn()) return;
      montado = true;
      hoja = hacer('style', '', CSS_FX);
      hoja.id = 'z18-fx-css';
      document.head.appendChild(hoja);
      montarBoton();
      montarFila();
      if (!fila) addEventListener('load', montarFila, { once: true });                                   // «Mi cuenta» puede armarse un poco después
      OYENTES.forEach(([n, f, c]) => document.addEventListener(n, f, c));
      if (quiere) { armarDesbloqueo(); if (ac) reanudar().then(() => sincronizarUI()); }
      sincronizarUI();
      programarVisita(true);
    };
    const desmontar = () => {
      if (!montado) return;
      montado = false;
      OYENTES.forEach(([n, f, c]) => document.removeEventListener(n, f, c));
      clearTimeout(tVisita);
      if (visita.parar) visita.parar();
      timers.forEach(clearTimeout); timers.clear();
      Array.from(anims).forEach(a => { try { a.cancel(); } catch (e) { /* ya terminó */ } }); anims.clear();
      quitarDesbloqueo();
      cerrarContexto();
      ['z18-fx', 'z18-visitas', 'z18-fx-css', 'z18-snd', 'sonidoRow'].forEach(id => { const n = document.getElementById(id); if (n) n.remove(); });
      fila = boton = hoja = null;
      ultimoN = 0;
    };

    /* Para la consola y las pruebas */
    window.Z18Sonido = {
      get encendido() { return quiere; },                                                                 // ¿el cliente lo prendió?
      get listo() { return listo(); },                                                                    // ¿el audio ya está andando? (el aparato exige un toque antes)
      get evento() { return K; },
      get tipos() { return Array.from(new Set(Object.keys(SONIDOS[K] || {}).concat(Object.keys(COMUNES)))); },
      encender: prenderSonido, apagar: apagarSonido, alternar: () => (quiere ? apagarSonido() : prenderSonido()),
      tocar, renderizar, bitacora, descartes
    };
    window.Z18Visitas = {
      lanzar: opc => lanzarVisita(true, opc),                                                             // hace pasar al visitante ahora mismo (devuelve una promesa que termina cuando se fue)
      cancelar: () => { if (visita.parar) visita.parar(); },
      get activa() { return visita.activa; }, get contador() { return visita.n; }, horario: HORARIO[K] || null
    };
    const vigilar = () => {
      if (eventoOn()) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar, { once: true }); else montar(); }
      else desmontar();
    };
    if (typeof MutationObserver === 'function') new MutationObserver(vigilar).observe(raiz, { attributes: true, attributeFilter: ['data-evento'] });
    vigilar();
  })();

  /* ───────────────────────────── CARGADOR ───────────────────────────── */
  if (activeEvent === null || activeEvent === undefined || activeEvent === false || activeEvent === '') return;   // apagado: no se toca el DOM

  const registrado = typeof activeEvent === 'string' && Object.prototype.hasOwnProperty.call(EVENTS, activeEvent);   // ¿tiene entrada en EVENTS (decorado / logo)?
  if (!registrado && !(typeof activeEvent === 'string' && /^[a-z][a-z0-9-]{0,40}$/.test(activeEvent))) {
    console.warn('[Z18] Evento desconocido en activeEvent:', activeEvent, '· el nombre va en minúsculas, sin espacios ni tildes (por ejemplo \'navidad\') · con entrada en EVENTS:', Object.keys(EVENTS).join(', '));
    return;
  }
  const mod = registrado ? EVENTS[activeEvent] : {};    // sin entrada: evento «solo CSS» (su sección de styles.css), sin decorado ni logo propio

  const CLAVE = 'z18_evento_off';                     // localStorage: nombre del evento que el CLIENTE apagó desde «Mi cuenta»
  const apagadoPorCliente = () => { try { const v = localStorage.getItem(CLAVE); return v === activeEvent || (activeEvent === 'navidadnueva' && v === 'navidad'); } catch (e) { return false; } };   // la Navidad nueva (25 y 26) respeta también lo que el cliente decidió con la Navidad de siempre
  const guardarEleccion = si => { try { if (si) localStorage.removeItem(CLAVE); else localStorage.setItem(CLAVE, activeEvent); } catch (e) { /* sin almacenamiento: vale solo para esta visita */ } };

  const nodes = [];            // todo lo que inyecta el evento (se quita al apagar)
  let limpiar = null;          // limpieza extra que devuelva el js del mod
  let armado = false;          // ¿ya se inyectó el decorado? (necesita el DOM armado)
  const root = document.documentElement;
  const encendido = () => root.getAttribute('data-evento') === activeEvent;   // ¿el evento está puesto ahora? LA señal: el atributo del que cuelga el tema

  /* La sección del evento en styles.css: las reglas cuyo selector nombra html[data-evento="…"] (también dentro de @media, @supports…). De ahí salen dos cosas:
     · ¿existe? Un evento sin entrada en EVENTS solo se enciende si styles.css trae su sección: un error de tipeo en activeEvent no deja un interruptor sin tema.
     · su nombre y su emoji (--evento-nombre / --evento-emoji), leídos de las reglas y no del estilo calculado, así siguen a mano aunque el evento esté apagado. */
  let reglasDelEvento = null;
  const seccionEnCss = () => {
    if (reglasDelEvento) return reglasDelEvento;
    const clave = '[data-evento="' + activeEvent + '"]', halladas = [];
    const recorrer = reglas => Array.prototype.forEach.call(reglas, r => {
      if (r.selectorText && r.selectorText.indexOf(clave) >= 0) halladas.push(r);
      if (r.cssRules) recorrer(r.cssRules);
    });
    Array.prototype.forEach.call(document.styleSheets, hoja => { try { recorrer(hoja.cssRules); } catch (e) { /* una hoja de otro dominio no se puede leer: se la salta */ } });
    return halladas.length ? (reglasDelEvento = halladas) : halladas;           // solo se guarda si existe: si styles.css todavía no llegó, la próxima vez se busca de nuevo
  };
  const textoDeLaSeccion = variable => {              // --evento-nombre: "Navidad"  →  Navidad (sin comillas); '' si la sección no lo trae
    const reglas = seccionEnCss();
    for (let i = 0; i < reglas.length; i++) {
      const v = (reglas[i].style.getPropertyValue(variable) || '').trim(), m = /^(["'])([\s\S]*)\1$/.exec(v), t = (m ? m[2] : v).trim();
      if (t) return t;
    }
    return '';
  };
  const nombreDe = () => mod.nombre || textoDeLaSeccion('--evento-nombre') || activeEvent.charAt(0).toUpperCase() + activeEvent.slice(1).replace(/-/g, ' ');
  const emojiDe = () => mod.emoji || textoDeLaSeccion('--evento-emoji');
  const retirarAPI = () => { try { delete window.Z18Events; } catch (e) { window.Z18Events = undefined; } };   // sin API no hay interruptor en «Mi cuenta»

  /* Logo del evento (mod.logo) en los <img> de mod.logoEn. Los logos siguen a html[data-evento]: aplicarLogos() solo actúa con el evento puesto y
     devolverLogos() los devuelve a todos. Este archivo corre en el <head>, ANTES de que existan los <img>: un observador los cambia en el instante
     en que el navegador los arma (antes de dibujarlos) y, al terminar de armarse la página, se hace un último repaso. Si la página ya está armada
     (interruptor de «Mi cuenta», consola) se cambian en el acto. De cada <img> se guarda su src y su onerror originales: ahí vuelven al apagar el
     evento, y también si el archivo del evento no se encuentra en ninguna ruta (404, red caída): entonces vuelven TODOS y en esta visita no se reintenta. */
  const LOGO_EN = (mod.logo ? [].concat(mod.logoEn || '#logo') : []).filter(sel => {      // sin logoEn: solo la cabecera; un selector inválido se ignora (avisa)
    try { if (typeof sel !== 'string') return false; document.querySelector(sel); return true; }
    catch (e) { console.error('[Z18] logoEn: selector inválido «' + sel + '» (se ignora)'); return false; }
  });
  const logos = [];                                   // [{ el, src, onerror }]: cada <img> cambiado, con su src y su onerror tal como venían en el HTML
  let logoRoto = false;                               // el archivo del evento no cargó en ninguna ruta: en esta visita no se vuelve a intentar
  /* Dónde se busca el archivo: en la ruta de `logo` ('assets/logo-navidad.webp') y, si no está ahí, en la RAÍZ del sitio con el mismo nombre
     ('logo-navidad.webp'): así funciona también cuando el repositorio guarda los archivos sueltos, igual que el logo de siempre (que cae a 'logo.webp'). */
  const NOMBRE_DE_ARCHIVO = /^(?:[^\/:?#]+\/)+([^\/:?#]+)$/;      // 'assets/logo.webp' → 'logo.webp': solo rutas relativas dentro de una carpeta (no URLs ni rutas que empiezan con /)
  const RUTAS = (() => {
    const m = NOMBRE_DE_ARCHIVO.exec(mod.logo || '');
    return mod.logo ? [mod.logo].concat(m ? [m[1]] : []) : [];
  })();
  let intento = 0;                                    // cuál de RUTAS usan los <img> (0 = la configurada)
  let probando = false;                               // se está buscando el archivo en la ruta siguiente
  let vigiaLogo = null;                               // observador que espera a los <img> mientras la página se está armando
  const pararVigiaLogo = () => { if (vigiaLogo) { vigiaLogo.disconnect(); vigiaLogo = null; } };
  const devolverLogos = () => {                       // cada <img> vuelve a su src y a su onerror originales
    pararVigiaLogo();
    logos.splice(0).forEach(({ el, src, onerror }) => {
      el.onerror = onerror;
      if (src === null) el.removeAttribute('src'); else el.setAttribute('src', src);
    });
  };
  /* Si el logo del evento no está en la ruta configurada, se prueba en la raíz SIN tocar los <img> hasta saber si está (con una imagen suelta, que el navegador
     guarda en su caché y que luego usan los <img>). Si no está en ninguna ruta, vuelven los logos de siempre y la consola (DevTools → Console) dice POR QUÉ: se consulta
     cada archivo una sola vez y se distingue 404 (no está en esa ruta), 200 con otra página en vez de una imagen (tipo MIME equivocado: típico de un rewrite de Vercel),
     archivo dañado y pedido bloqueado. Z18Events.diagnostico() hace esa misma consulta a pedido y además revisa el interruptor, la elección de este navegador y cada
     selector de logoEn. */
  const urlDe = ruta => { try { return new URL(ruta, document.baseURI).href; } catch (e) { return ruta; } };
  const consultarLogo = url => {                      // → Promise de { bien, noEsta, texto }: lo que responde el servidor por ese archivo, en una frase
    if (typeof fetch !== 'function') return Promise.resolve({ bien: false, texto: 'este navegador no permite consultar el archivo: abrilo en una pestaña nueva para ver qué responde el servidor.' });
    return fetch(url, { cache: 'no-store' }).then(res => {
      try { if (res.body) res.body.cancel(); } catch (e) { /* solo interesan los encabezados */ }
      const tipo = (res.headers.get('content-type') || 'sin tipo').split(';')[0].trim().toLowerCase();
      if (res.status === 404) return { bien: false, noEsta: true, texto: 'HTTP 404: el archivo NO está en esa ruta del sitio publicado (no es un problema de CORS ni de tipo MIME).' };
      if (!res.ok) return { bien: false, texto: 'HTTP ' + res.status + (res.statusText ? ' ' + res.statusText : '') + ': el servidor rechazó el pedido del archivo.' };
      if (tipo.indexOf('image/') !== 0) return { bien: false, texto: 'HTTP ' + res.status + ' pero el servidor devolvió «' + tipo + '» en vez de una imagen (tipo MIME incorrecto). Pasa cuando el archivo no existe y el sitio contesta con otra página (por ejemplo, una regla rewrite de vercel.json que manda todo a index.html).' };
      return { bien: true, texto: 'HTTP ' + res.status + ' y tipo «' + tipo + '»: el servidor entrega bien el archivo.' };
    }).catch(err => ({ bien: false, texto: 'no se pudo consultar el archivo (' + ((err && err.message) || err) + '): sin conexión, bloqueado por una extensión del navegador o una política de seguridad (CSP), o está en otro dominio sin permiso CORS. Abrilo en una pestaña nueva para ver qué responde.' }));
  };
  const causas = (urls, cs) => urls.map((u, i) => '  · ' + u + ' → ' + cs[i].texto + (cs[i].bien
    ? ' Entonces falla el navegador al dibujarlo: el archivo está dañado, incompleto o no es un WebP válido; o algo (una extensión, la política CSP img-src) lo bloqueó; o la conexión falló justo en ese momento (recargá con Ctrl+F5 para descartarlo).' : '')).join('\n');
  const explicarFalloLogo = falladas => {             // el archivo no cargó en ninguna ruta: la consola dice qué se probó y por qué falló cada una
    const urls = falladas.map(urlDe);
    console.error('[Z18] El logo del evento «' + nombreDe() + '» no cargó: ' + urls.join(' ni ') + ' · se muestra el logo de siempre (event-manager.js → logo: \'' + mod.logo + '\'). Consultando al servidor para ver la causa…');
    Promise.all(urls.map(consultarLogo)).then(cs => console.error('[Z18] Causa de que no cargue el logo del evento «' + nombreDe() + '»:\n' + causas(urls, cs)
      + (cs.every(c => c.noEsta) ? '\nSolución: subí el archivo al repositorio con ese nombre EXACTO —carpeta y mayúsculas: Vercel las distingue— a «' + mod.logo + '»'
        + (RUTAS.length > 1 ? ' (o a la raíz, como «' + RUTAS[1] + '»)' : '') + ', esperá a que Vercel termine de publicar y recargá con Ctrl+F5.' : ''))).catch(() => { /* el aviso nunca rompe nada */ });
  };
  const avisarRutaAlternativa = falladas => {         // no estaba en la ruta configurada pero sí en la raíz: funciona, y la consola lo cuenta (con la causa)
    const urls = falladas.map(urlDe), usada = urlDe(RUTAS[intento]);
    Promise.all(urls.map(consultarLogo)).then(cs => console.warn('[Z18] El logo del evento «' + nombreDe() + '» no está en la ruta configurada (event-manager.js → logo: \'' + mod.logo
      + '\') y se usa el de la raíz del sitio: ' + usada + '. Funciona, pero lo correcto es subirlo a «' + mod.logo + '» en el repositorio.\n' + causas(urls, cs))).catch(() => { /* el aviso nunca rompe nada */ });
  };
  const rendirse = falladas => {                      // no está en ninguna ruta: vuelven los logos de siempre (todos), con su respaldo, y la consola explica por qué
    probando = false;
    logoRoto = true;
    devolverLogos();
    try { explicarFalloLogo(falladas); } catch (e) { /* el aviso nunca rompe nada */ }
  };
  const cuidarFavicon = () => {                       // repositorio plano: el ícono de la pestaña (assets/logo.webp) tampoco existe → se usa el mismo archivo suelto en la raíz
    const ln = document.querySelector('link[rel~="icon"]');          // (lo que hace el onerror del logo de siempre, que acá no corre porque la cabecera muestra el del evento)
    const href = ln && ln.getAttribute('href'), m = href && NOMBRE_DE_ARCHIVO.exec(href);
    if (!m) return;
    const a = new Image();
    a.onerror = () => { const b = new Image(); b.onload = () => ln.setAttribute('href', m[1]); b.src = m[1]; };
    a.src = href;
  };
  const probarRutas = (desde, falladas) => {          // `falladas` no cargaron: se prueba la ruta `desde` (si queda alguna) antes de rendirse
    if (desde >= RUTAS.length) { rendirse(falladas); return; }
    let sonda;
    try { sonda = new Image(); } catch (e) { rendirse(falladas); return; }
    probando = true;
    sonda.onload = () => {
      probando = false;
      if (logoRoto) return;
      intento = desde;                                // desde ahora se usa esta ruta (también si el evento se apaga y se vuelve a prender)
      logos.forEach(l => l.el.setAttribute('src', RUTAS[intento]));
      try { avisarRutaAlternativa(falladas); cuidarFavicon(); } catch (e) { /* el aviso nunca rompe nada */ }
    };
    sonda.onerror = () => probarRutas(desde + 1, falladas.concat(RUTAS[desde]));
    sonda.src = RUTAS[desde];
  };
  const falloLogo = () => {                           // un <img> con el logo del evento no cargó
    if (logoRoto || probando) return;                 // (si fallan varios <img> a la vez, se atiende una sola vez)
    probarRutas(intento + 1, [RUTAS[intento]]);
  };
  const aplicarLogos = () => {                        // cambia los <img> que ya existen y todavía no se cambiaron (no hace nada si el evento no está puesto)
    if (logoRoto || !encendido()) return;
    LOGO_EN.forEach(sel => document.querySelectorAll(sel).forEach(el => {
      if (el.tagName !== 'IMG' || logos.some(l => l.el === el)) return;
      logos.push({ el, src: el.getAttribute('src'), onerror: el.onerror });
      el.onerror = falloLogo;                         // si el archivo del evento falla, vuelve el logo de siempre
      el.setAttribute('src', RUTAS[intento]);
    }));
  };
  const alTerminarDeArmar = () => {                   // la página terminó de armarse: último repaso y se deja de vigilar
    aplicarLogos();
    pararVigiaLogo();
    if (encendido() && !logoRoto) LOGO_EN.forEach(sel => {      // un selector que no llega a ningún <img> se avisa en la consola
      const els = document.querySelectorAll(sel);
      if (!els.length) console.error('[Z18] logoEn: el selector «' + sel + '» no encontró ningún elemento en la página, así que ese logo no se cambia. Revisá que coincida con la etiqueta del index.html (por ejemplo <img id="logo"> para \'#logo\').');
      else if (!Array.prototype.some.call(els, el => el.tagName === 'IMG')) console.error('[Z18] logoEn: el selector «' + sel + '» encontró <' + els[0].tagName.toLowerCase() + '>, que no es un <img>, así que ese logo no se cambia. El selector tiene que apuntar a la etiqueta <img> del logo.');
    });
  };
  const buscarLogos = () => {                         // al encender: cambia ya los que existan y, si la página todavía se está armando, vigila a los que falten
    if (!LOGO_EN.length || logoRoto) return;
    aplicarLogos();
    if (document.readyState !== 'loading') return;    // ya está armada: no queda nada por esperar
    if (!vigiaLogo && typeof MutationObserver === 'function') {
      vigiaLogo = new MutationObserver(aplicarLogos);
      vigiaLogo.observe(root, { childList: true, subtree: true });
    }
    document.addEventListener('DOMContentLoaded', alTerminarDeArmar, { once: true });
  };

  const quitar = () => {                              // deshace TODO lo que puso el evento (no toca la elección guardada)
    armado = false;
    try { if (typeof limpiar === 'function') limpiar(); } catch (e) { /* nada */ }
    limpiar = null;
    nodes.splice(0).forEach(n => n.remove());
    devolverLogos();
    root.removeAttribute('data-evento');
  };

  const armar = () => {                               // inyecta el decorado; si el mod falla se apaga solo y se retira la API (el interruptor desaparece)
    if (!encendido() || armado) return;
    if (!registrado && !seccionEnCss().length) {      // evento «solo CSS» que no está en styles.css (error de tipeo en activeEvent, o styles.css todavía sin subir): no se enciende nada
      if (document.readyState !== 'complete') { addEventListener('load', armar, { once: true }); return; }   // styles.css puede estar terminando de llegar: se mira de nuevo al terminar la carga
      console.warn('[Z18] Evento desconocido en activeEvent: ' + activeEvent + ' · no hay ninguna sección html[data-evento="' + activeEvent + '"] en styles.css ni una entrada en EVENTS (event-manager.js): no se enciende nada. ¿Error de tipeo?');
      quitar();
      retirarAPI();
      return;
    }
    armado = true;
    const add = (nodo, padre = document.body, alInicio = false) => { alInicio ? padre.prepend(nodo) : padre.appendChild(nodo); nodes.push(nodo); return nodo; };
    try {
      if (mod.css) { const st = document.createElement('style'); st.id = `z18-evento-${activeEvent}-css`; st.textContent = mod.css; add(st, document.head); }
      if (mod.cssUrl) { const ln = document.createElement('link'); ln.rel = 'stylesheet'; ln.href = mod.cssUrl; ln.id = `z18-evento-${activeEvent}-link`; add(ln, document.head); }
      if (typeof mod.js === 'function') {
        limpiar = mod.js({ add, root, header: document.querySelector('header'), reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches });
      }
      if (mod.jsUrl) { const sc = document.createElement('script'); sc.src = mod.jsUrl; sc.defer = true; sc.id = `z18-evento-${activeEvent}-script`; add(sc, document.body); }
    } catch (e) {
      console.error('[Z18] El evento «' + activeEvent + '» falló y se apagó solo:', e);   // un mod roto nunca rompe la web
      quitar();
      retirarAPI();
    }
  };

  const encender = () => {                            // se puede llamar las veces que sea: nada se duplica
    root.setAttribute('data-evento', activeEvent);                                  // YA: el tema de styles.css cuelga de este atributo y así se pinta desde el primer dibujo
    buscarLogos();                                                                  // YA también: los logos del evento reemplazan a los de siempre antes del primer dibujo
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', armar, { once: true });
    else armar();
  };

  /* Z18Events.diagnostico(): revisa de una vez TODO lo que puede dejar a la vista el logo de siempre y lo escribe en la consola con ✔ / ✘ (una sola salida, fácil de copiar).
     Devuelve una promesa con el mismo informe como objeto. */
  const diagnostico = () => {
    const urls = RUTAS.map(urlDe);
    const lineas = [], informe = { evento: activeEvent, encendido: encendido(), apagadoPorElNavegador: apagadoPorCliente(), logoRoto, urls, rutaEnUso: RUTAS[intento] || null, selectores: [], servidor: null };
    const linea = (bien, texto) => lineas.push((bien ? '✔ ' : '✘ ') + texto);
    linea(true, 'Interruptor general (event-manager.js): activeEvent = \'' + activeEvent + '\'');
    linea(!apagadoPorCliente(), apagadoPorCliente()
      ? 'Este navegador apagó el evento desde «Mi cuenta» (localStorage ' + CLAVE + ' = \'' + activeEvent + '\'): por eso se ve el logo de siempre. Para prenderlo: Z18Events.elegir(true)'
      : 'Este navegador no apagó el evento (localStorage ' + CLAVE + ' no lo apaga)');
    linea(encendido(), encendido()
      ? '<html data-evento="' + activeEvent + '"> está puesto: el evento está encendido'
      : '<html data-evento> no está puesto: el evento está apagado y se ven los logos de siempre. Para prenderlo en esta visita: Z18Events.encender()');
    if (!registrado) {                                // evento «solo CSS»: lo que lo hace valer es su sección de styles.css
      const hay = seccionEnCss().length > 0;
      linea(hay, hay ? 'styles.css trae la sección del evento (reglas html[data-evento="' + activeEvent + '"])'
        : 'styles.css NO trae ninguna regla html[data-evento="' + activeEvent + '"] y activeEvent no tiene entrada en EVENTS: revisá el nombre (¿error de tipeo?) o sumá la sección del evento');
      lineas.push('· «' + nombreDe() + '» no tiene logo propio: un evento solo con la sección de styles.css no cambia ningún logo (para tener uno, sumá `logo` en una entrada de EVENTS)');
    } else if (!mod.logo) linea(false, 'el evento «' + nombreDe() + '» no tiene logo propio (falta logo: en su entrada de EVENTS): no se cambia ningún logo');
    LOGO_EN.forEach(sel => {
      const els = Array.prototype.slice.call(document.querySelectorAll(sel)), imgs = els.filter(el => el.tagName === 'IMG');
      informe.selectores.push({ selector: sel, elementos: els.length, imagenes: imgs.length });
      if (!els.length) linea(false, '«' + sel + '» no encuentra ningún elemento: no coincide con ninguna etiqueta del index.html actual');
      else if (!imgs.length) linea(false, '«' + sel + '» encuentra <' + els[0].tagName.toLowerCase() + '>, que no es un <img>: ese logo no se cambia');
      else imgs.forEach(img => {
        const src = img.getAttribute('src'), usa = RUTAS.indexOf(src) >= 0, ve = img.complete && img.naturalWidth > 0, espera = !img.complete && img.loading === 'lazy';
        const txt = '«' + sel + '» → <img src="' + src + '"> usa el logo ' + (usa ? 'del evento' : 'de siempre')
          + (ve ? ' y se ve' : espera ? ' (todavía no lo pidió: es «lazy» y carga al llegar hasta él)' : ' y NO se ve (no cargó o todavía está cargando)');
        if (usa && espera) lineas.push('· ' + txt); else linea(usa && ve, txt);
      });
    });
    if (mod.logo) {
      linea(!logoRoto, logoRoto ? 'el logo del evento ya falló en esta visita (por eso volvieron los de siempre): recargá para reintentar' : 'el logo del evento no falló en esta visita');
      if (intento > 0) linea(false, 'se está usando la ruta alternativa «' + RUTAS[intento] + '» porque «' + mod.logo + '» no cargó: conviene subir el archivo a «' + mod.logo + '»');
      lineas.push('· Ruta configurada (event-manager.js → logo): \'' + mod.logo + '\'' + (RUTAS.length > 1 ? ' · si no está ahí se prueba en la raíz: \'' + RUTAS[1] + '\'' : ''));
    }
    const cerrar = () => { console.log('[Z18] Diagnóstico del logo del evento «' + nombreDe() + '»\n' + lineas.join('\n')); return informe; };
    if (!mod.logo) return Promise.resolve(cerrar());
    informe.servidor = [];
    const revisar = i => consultarLogo(urls[i]).then(c => {       // se consulta la ruta configurada y, solo si no está bien, la siguiente (la raíz)
      informe.servidor.push({ url: urls[i], bien: c.bien, texto: c.texto });
      linea(c.bien, 'Servidor · ' + urls[i] + ' → ' + c.texto);
      return !c.bien && i + 1 < urls.length ? revisar(i + 1) : null;
    });
    return revisar(0).then(cerrar);
  };

  /* API pública (la usa el interruptor de «Mi cuenta» en app.js y la consola) */
  window.Z18Events = {
    activo: activeEvent, get nombre() { return nombreDe(); }, get emoji() { return emojiDe(); }, logo: mod.logo || '', logoEn: LOGO_EN.slice(),
    get encendido() { return encendido(); },
    encender, apagar: quitar,                         // solo esta visita
    diagnostico,                                      // revisa por qué se ve (o no) el logo del evento y lo escribe en la consola
    elegir: si => { guardarEleccion(!!si); if (si) encender(); else quitar(); }   // lo que hace el interruptor: aplica y guarda la elección del cliente
  };

  if (!apagadoPorCliente()) encender();               // salvo que el cliente lo haya apagado en una visita anterior
})(activeEvent);
