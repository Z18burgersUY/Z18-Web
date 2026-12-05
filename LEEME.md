# Z18 · Nochebuena 🌙: el 24 de diciembre, con su logo, su sonido y Papá Noel cruzando la luna

Son **3 archivos**, completos, para subir a la **raíz del repo de la web** (al lado de `logo.webp`):

- **Reemplazan** a los que ya están: **`event-manager.js`** y **`styles.css`**.
- **Nuevo** (es tu logo de Nochebuena, pasado a WebP de 512 × 512 con fondo transparente, 149 KB): **`logo-nochebuena.webp`**.

Nada más: no cambian `index.html`, `app.js`, `tailwind.css`, `sw.js`, `vercel.json`, los otros logos, las fotos, el panel de cocina, Firebase ni las reglas de Firestore. Este `LEEME.md` no se sube.

Lo armé encima de lo que hoy está publicado (el último commit del repo, `025d68f`, del 2 de diciembre): los otros seis temas (Neón, Navidad, Año Nuevo, Reyes, Verano y Carnaval) quedan idénticos.

## Qué hace

- **Se prende y se apaga solo, por fecha:** el **jueves 24 de diciembre**, de las 00:00 a las 24:00 (hora de Montevideo, sea cual sea la zona horaria del celular). Es un solo día en el medio de Navidad, así que Navidad queda partida en dos tramos. No hay que subir nada ese día: manda el calendario que queda escrito en `event-manager.js`.

  | Del… | al… | Tema |
  |---|---|---|
  | jue 26 de nov | mié 23 de dic | 🎄 Navidad |
  | **jue 24 de dic** | **jue 24 de dic** | **🌙 Nochebuena (nuevo)** |
  | vie 25 de dic | sáb 26 de dic | 🎄 Navidad otra vez |
  | dom 27 de dic | sáb 2 de ene | 🎆 Año Nuevo |
  | dom 3 de ene | mié 6 de ene | 👑 Reyes |
  | jue 7 de ene | jue 21 de ene | ☀️ Verano |
  | vie 22 de ene | mar 9 de feb | 🥁 Carnaval (fechas aproximadas, como en la entrega anterior) |
  | mié 10 de feb | dom 28 de feb | ☀️ Verano otra vez |
  | después | | la web de siempre, sin tema |

  Lo único que cambia del calendario es el 24 de diciembre: todos los demás días rige lo mismo que hoy.
- **Lo podés subir hoy:** hasta el 23 de diciembre la web se ve igual que ahora (Navidad) y la Nochebuena aparece sola el 24.
- **Cada cliente puede apagar el tema** desde «Mi cuenta» (el interruptor dice «🌙 Tema de Nochebuena»). Apagarlo vale solo para ese tema.
- **Los precios, el carrito, los pedidos y la cocina funcionan exactamente igual.** El decorado no se puede tocar (no tapa botones) y el texto del pedido que sale por WhatsApp es el mismo que sin tema.
- **Con «reducir movimiento» activado en el celular no se mueve nada:** ni animaciones, ni visitante, ni partículas.
- **El tema se elige al abrir la página:** si alguien la deja abierta pasada la medianoche, sigue viendo la Nochebuena (con el cartel «🎄 ¡Feliz Navidad!») hasta que la recargue; al recargar ya ve la Navidad. Así funcionan todos los temas; lo comprobé con este.

## Qué se ve

La cabecera se vuelve **la noche del 24**: azul medianoche con oro, rojo navideño y verde menta, en modo oscuro y en modo claro. Tu logo de Nochebuena aparece en la cabecera, en el pie y en «Mi cuenta».

- **El cielo:** estrellitas que centellean (blancas, doradas y verde menta) y luciérnagas que aparecen, vagan despacio y se apagan.
- **El pueblito:** abajo de la cabecera, con las ventanas encendidas que parpadean y arbolitos de luces. Alrededor, fuegos artificiales de lejos (peonías, anillos, sauces y palmeras, a distintas distancias) y una guirnalda de focos que titilan.
- **Sobre el logo:** un brillo en la estrella del árbol, un halo en su luna y destellos dorados sobre el dibujo.
- **Los detalles:** un sello inclinado **«🎄 Feliz Nochebuena»**, emojis en los títulos de la carta (🍔 🎁 🍽️ 🍕 🌟 🍟 🥂) y en los paneles (🛷 carrito, 🔔 avisos, 🎄 «Mi cuenta»), una guirnalda en el borde de cada tarjeta del menú y del pie, y un destello que titila junto a cada título.
- **Cuenta regresiva hasta la medianoche:** una etiqueta que dice «🌙 Faltan 11:59:57» y baja segundo a segundo hasta las 00:00 del 25. (Antes del 24, por ejemplo si lo mirás hoy con `?evento=nochebuena`, dice «Faltan 20d 03:59:57».) En los últimos 10 segundos aparece un número grande por segundo, con su tic-tac.
- **A las 00:00 del 25, si la página está abierta:** doce campanadas con un aro de luz por cada una, un resplandor dorado, cinco fuegos artificiales arriba, estrellas doradas que caen como nieve y, en grande, **«¡Feliz Navidad!»**. La etiqueta pasa a decir «🎄 ¡Feliz Navidad!». Dura unos 9 segundos. Si alguien abre la página pasada la medianoche, **no** se festeja de golpe.
- **Al tocar el logo:** un aro de luz y estrellitas ✦ doradas, con un arpegio de caja de música y cascabeles.
- **Al tocar «Agregar al carrito»:** un 🎁 sale volando en arco hasta el carrito, que rebota al recibirlo.

## Visitante: Papá Noel cruza una luna gigante

Unos segundos después de abrir la página (entre 8 y 14) y después más o menos cada minuto (entre 60 y 95 segundos), sale una **luna enorme** sobre un cielo oscuro con estrellitas y **el trineo de Papá Noel con los renos la cruza despacio**, de lado a lado, en un arco (12,4 segundos). Se ve en silueta azul noche, con la nariz de Rodolfo encendida. Suenan cascabeles, un **«¡jo, jo, jo!»** justo cuando pasa por el centro de la luna y «Noche de paz» en caja de música.

- Nunca pasa con un panel abierto (carrito, «Mi cuenta», avisos…), con la pestaña en segundo plano ni con «reducir movimiento», y **no recibe toques**: no bloquea nada. Va por delante de la página y de la barra de categorías, pero por debajo de los paneles.
- **A medianoche se va:** si está cruzando cuando llegan las 00:00, se corta, y mientras dura el festejo (13 segundos) no sale otro.

## Sonido (apagado de fábrica, como en los otros temas)

- Sigue el botón **🔊** de abajo a la izquierda (y la fila **«Sonido del tema»** en «Mi cuenta»): sale apagado y cada cliente lo prende si quiere. **No hay archivos de audio:** todo se fabrica en el aparato en el momento, así que no pesa nada y no hay nada que subir.
- La Nochebuena suena a **caja de música y cascabeles**: al prender el sonido, al tocar «Agregar», al tocar el logo, con los destellos del logo y los fuegos de la cabecera, con el trineo, con «Noche de paz» (unos 10 segundos) y con la medianoche: **doce campanadas graves, cinco fuegos que silban y estallan, aplausos y un brindis de copas** (unos 11 segundos).
- **En un iPhone con el modo silencio puesto no suena** (es una regla de Apple para toda la web).

## Ver la Nochebuena antes del 24

Agregá **`?evento=nochebuena`** al final de la dirección: https://z18-web.vercel.app/?evento=nochebuena

Vale **solo para esa pantalla**: no se guarda y no cambia nada para los demás clientes. Si un cliente apagó ese tema desde «Mi cuenta», sigue apagado. (Los otros temas se ven igual con `?evento=navidad`, `anionuevo`, `reyes`, `verano`, `carnaval` y `estreno`.)

**La medianoche no se puede adelantar:** el festejo (campanadas, fuegos, «¡Feliz Navidad!») pasa solo cuando la cuenta regresiva llega a cero. Para verlo en vivo, abrí la página unos segundos antes de las 00:00 del 25 (con `?evento=nochebuena` o, el 24, de la manera normal). Yo lo probé con un reloj simulado.

## Cambiar días o textos (todo está en `event-manager.js`)

- **El día:** buscá `CALENDARIO` (línea 88). La Nochebuena es la línea 91: `{ evento: 'nochebuena', desde: '2026-12-24', hasta: '2026-12-24' }`; se editan las fechas (formato `AAAA-MM-DD`, las dos incluidas). Una fecha mal escrita se ignora y la web sigue como siempre (no se rompe nada). **Si querés que el 24 vuelva a ser Navidad**, cambiá `'nochebuena'` por `'navidad'` en esa línea y no hace falta tocar nada más.
- **La cuenta regresiva** apunta siempre a las 00:00 del 25 de diciembre (línea 535, `hasta: [anio, 12, 25]`) y no se mueve con el calendario. El calendario está escrito para 2026-2027: para la Nochebuena del año que viene hay que sumar su línea (la cuenta regresiva ya sabe sola en qué año está).
- **Cada cuánto pasa Papá Noel:** `HORARIO` (línea 1435), en segundos; buscá dentro de esa línea `nochebuena: { primera: [8, 14], cada: [60, 95] }`. `primera` es cuándo sale el primero tras abrir la página y `cada` el tiempo entre uno y otro. Números más grandes = menos visitas.
- **El texto del sello:** `sello: '🎄 Feliz Nochebuena'` (línea 423).
- **Apagar todo en cualquier momento:** `const activeEvent = null;` (línea 80). Con `'calendario'` (como queda) manda el calendario.

## Subir y probar

Subí los 3 archivos, esperá a que Vercel publique (uno o dos minutos) y abrí **https://z18-web.vercel.app/?evento=nochebuena**. Mirá:
1. La **cabecera**: el logo de Nochebuena, el cielo con estrellas, el pueblito, el sello y la cuenta regresiva. Probala también en modo claro.
2. Tocá **🔊** (con el volumen del celular arriba): tiene que sonar y el botón queda latiendo. Tocá el **logo** y tocá **«Agregar»**: el 🎁 tiene que volar hasta el carrito.
3. Esperá entre 8 y 14 segundos con la página abierta y sin paneles: tiene que cruzar Papá Noel por la luna.
4. «Mi cuenta» → apagá y prendé el tema y el sonido.
5. Hacé un pedido de prueba hasta el botón de WhatsApp: el mensaje tiene que salir igual que siempre.
6. Abrí la web **sin** el `?evento=`: hasta el 23 de diciembre tiene que verse como hoy (Navidad).

Los clientes que ya visitaron la web ven todo desde su próxima visita (la web pide primero lo último a internet).

## Cómo se probó

Navegador real, celular y escritorio, sobre estos mismos archivos y con un reloj simulado para las fechas:

- **Las pruebas nuevas de la Nochebuena (124 verificaciones, todas bien):** que el tema se vea con su logo en la cabecera, el pie y «Mi cuenta» (y que, si el archivo faltara, queden los logos de siempre y la consola avise cuál falta); la cuenta regresiva, sus últimos 10 segundos y la medianoche (y que no se festeje de golpe si abrís pasada la hora); el cielo, el pueblito y los fuegos; que nada se desborde ni tape un clic a 320, 360, 390, 412, 600, 768, 1024, 1280 y 1920 px; «reducir movimiento»; Papá Noel (que cruce el disco de la luna, que dure 12,4 segundos, que se vaya solo sin dejar restos, que se corte a medianoche y que no salga durante el festejo); el horario de las visitas; y el vuelo del 🎁 y el show del logo.
- **El calendario (113 instantes, todos bien):** comparé el sitio nuevo con el publicado en el cambio de cada día del calendario y al mediodía de cada día entre el 18 de noviembre y el 12 de febrero (y unos cuantos instantes sueltos, como las 00:00:01 del 24 y las 00:00 del 25). **Solo el 24 de diciembre es distinto.** Además probé el cambio de día con celulares configurados en seis zonas horarias (Samoa Americana y Kiritimati, que son las más extremas, y también Tokio, Los Ángeles, Madrid y Montevideo): en todas el 24 empieza y termina a las 00:00 de Montevideo (24 de 24 bien).
- **El sonido (sin parlantes, midiéndolo):** que las doce campanadas suenen una cada 0,64 segundos y que las notas de «Noche de paz» sean las que tienen que ser (se miden con el espectro). Además fabriqué y medí los 13 sonidos de la Nochebuena, uno por uno: ninguno sale vacío, con valores inválidos ni se pasa del volumen máximo (el más fuerte, el brindis de medianoche, llega a 0,81 de 1) (6 verificaciones del audio, todas bien).
- **El pedido, con clics reales:** con el tema puesto, agregar, abrir el carrito, completar el nombre y llegar a «Enviar por WhatsApp» (nada lo tapa) en celular y escritorio, en oscuro y en claro, y que el texto del pedido sea idéntico al de la web sin tema (20 verificaciones, todas bien).
- **Que se lea todo (contraste):** medido sobre los píxeles que se dibujan de verdad. En modo oscuro **todo** el texto cumple el nivel AA, salvo el botón de Facebook, que es de color de marca y es igual en todos los temas. En modo claro, la Nochebuena no suma ningún texto flojo que no tengan ya Navidad o Año Nuevo (17 verificaciones, todas bien).
- **Capturas de referencia:** guardé 5 capturas de la cabecera con «reducir movimiento» (celular y escritorio, cada uno en oscuro y en claro, y tablet en oscuro) y las pruebas comparan contra ellas: si algo cambia por accidente, se nota (5 de 5 iguales).
- **Que lo nuevo no pise nada (23 verificaciones, todas bien):** en `styles.css` todo lo nuevo es una sección aparte («EVENTO · NOCHEBUENA») y, sin ella, el archivo es **idéntico byte a byte** al publicado; en `event-manager.js` de las 1.824 líneas que ya estaban solo se tocaron 10 (el calendario, lo que vuela al carrito, el horario y el aviso de visitas, y el gancho de la medianoche), no se perdió ninguna declaración y lo agregado no llama a ningún sitio externo, no hace pedidos de red ni guarda nada en el aparato. También recompilé Tailwind con la misma receta del encabezado de `tailwind.css` (3 verificaciones): da lo mismo que lo publicado, así que **`tailwind.css` no hay que regenerarlo**.
- **Todo lo anterior sigue igual (139 verificaciones, todas bien):** comparé contra tu web de hoy, tema por tema, el decorado, los estilos, las capturas de pantalla (celular y escritorio, oscuro y claro), los sonidos, los visitantes, la medianoche y los días sin tema: los otros seis temas quedaron idénticos. (Los sonidos con ruido no salen idénticos al bit en cada pasada, así que los comparé por volumen, duración y forma.)
- **Roturas a propósito:** rompí el código de 26 maneras distintas, de a una por vez y en una copia (la Nochebuena corrida al 25, la cuenta regresiva apuntando al 26 o atada al año 2026, el festejo de medianoche genérico, Papá Noel que no se corta a medianoche, el pueblito sin su máscara, las campanadas juntas, una nota desafinada de «Noche de paz», un rojo sin contraste en modo claro, un cambio en las campanas de los otros temas…) y **las pruebas notaron las 26**.
- **Simulación de subida:** armé una copia del repo de GitHub de hoy (commit `025d68f`), le subí encima solo estos 3 archivos (Git marca exactamente 2 modificados y 1 nuevo) y pasé toda la batería sobre esa copia.

## Peso (te lo digo sin vueltas)

`event-manager.js` pasó de 183 KB a 225 KB (ya comprimido, de 54 a 62 KB) y `styles.css` de 116 KB a 130 KB (de 20,8 a 22,2 KB): **unos 9,4 KB más la primera vez que alguien abre la web** (después queda guardado en el aparato). El logo nuevo pesa 149 KB (los otros cuatro, de 106 a 122 KB): es el más pesado, pero solo lo baja quien abre la web con la Nochebuena puesta. `event-manager.js` se carga en el `<head>`, así que en una conexión lenta se nota un poco.

## Lo que no pude hacer

- **No pude escuchar los sonidos:** no tengo parlantes. Los verifiqué midiéndolos (volumen, notas, tiempos, que no se corten ni distorsionen), pero **cómo suenan lo tenés que juzgar vos**. Ojo con el «jo, jo, jo»: es sintetizado, no una voz grabada, y puede sonar a robot simpático; «Noche de paz» está en timbre de caja de música, no es una grabación.
- **No lo vi en un celular real ni en tu Vercel:** lo vi en el navegador de pruebas, en celular, tablet y escritorio, en oscuro y en claro.
- **La medianoche en vivo no la pude ver con el reloj de verdad:** la probé con un reloj simulado (campanadas, fuegos, cartel y que Papá Noel se corte). La primera vez que se ve de verdad es la noche del 24.
- **Papá Noel sobre la luna se ve bien recortado; cuando sale de la luna contra el cielo oscuro es apenas una silueta** (le puse un borde de luz para que se note un poco). Es a propósito, pero si lo querés más marcado se ajusta.
- **En modo claro hay textos de bajo contraste que ya estaban así** en los otros temas (por ejemplo el verde de WhatsApp, de más o menos 2 a 1): no los toqué.
- **No volví a correr las pruebas viejas del carrito, la cocina ni las reglas de Firestore:** mi espacio de trabajo se reinició y esas pruebas ya no están. No hacía falta tocarlas porque ninguno de esos archivos cambia (siguen idénticos a los publicados), y el recorrido del pedido lo cubrí con una prueba nueva con clics reales.
- Las fechas de **Carnaval siguen siendo aproximadas** (ver la tabla).
