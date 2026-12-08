# Z18 · Navidad nueva 🎅: el 25 y el 26 de diciembre, con su logo, su sonido y Papá Noel en moto

Son **3 archivos**, completos, para subir a la **raíz del repo de la web** (al lado de `logo.webp`):

- **Reemplazan** a los que ya están: **`event-manager.js`** y **`styles.css`**.
- **Nuevo** (es tu logo de Navidad, pasado a WebP de 512 × 512 con fondo transparente, 122 KB): **`logo-navidadnueva.webp`**.

Nada más: no cambian `index.html`, `app.js`, `tailwind.css`, `sw.js`, `vercel.json`, los otros logos, las fotos, el panel de cocina, Firebase ni las reglas de Firestore. Este `LEEME.md` no se sube.

Lo armé encima de lo que hoy está publicado (el último commit del repo, `8743954`, del 5 de diciembre, con la Nochebuena): **la Navidad de siempre (26 de noviembre al 23 de diciembre) y la Nochebuena (24) quedan exactamente como están**, igual que los otros cinco temas (Neón, Año Nuevo, Reyes, Verano y Carnaval).

## Qué hace

- **Se prende y se apaga solo, por fecha:** el **viernes 25 y el sábado 26 de diciembre**, de las 00:00 del 25 a las 24:00 del 26 (hora de Montevideo, sea cual sea la zona horaria del celular). Hasta ahora esos dos días eran «Navidad otra vez»; ahora es la versión nueva, bastante más armada. No hay que subir nada esos días: manda el calendario que queda escrito en `event-manager.js`.

  | Del… | al… | Tema |
  |---|---|---|
  | jue 26 de nov | mié 23 de dic | 🎄 Navidad (la de siempre, sin tocar) |
  | jue 24 de dic | jue 24 de dic | 🌙 Nochebuena (sin tocar) |
  | **vie 25 de dic** | **sáb 26 de dic** | **🎅 Navidad nueva (nuevo)** |
  | dom 27 de dic | sáb 2 de ene | 🎆 Año Nuevo |
  | dom 3 de ene | mié 6 de ene | 👑 Reyes |
  | jue 7 de ene | jue 21 de ene | ☀️ Verano |
  | vie 22 de ene | mar 9 de feb | 🥁 Carnaval (fechas aproximadas, como en la entrega anterior) |
  | mié 10 de feb | dom 28 de feb | ☀️ Verano otra vez |
  | después | | la web de siempre, sin tema |

  Lo único que cambia del calendario son el 25 y el 26 de diciembre: todos los demás días rige lo mismo que hoy.
- **Lo podés subir hoy:** hasta el 24 de diciembre la web se ve igual que ahora (Navidad y, el 24, Nochebuena) y la Navidad nueva aparece sola el 25.
- **Cada cliente puede apagar el tema** desde «Mi cuenta» (el interruptor dice «🎅 Tema de Navidad»). Como para el cliente es **el mismo «Tema de Navidad»** de siempre, **quien ya lo apagó antes tampoco ve la versión nueva**; apagar la nueva, en cambio, no apaga la de siempre, y apagar la Nochebuena no toca a ninguna de las dos.
- **Los precios, el carrito, los pedidos y la cocina funcionan exactamente igual.** El decorado no se puede tocar (no tapa botones) y el texto del pedido que sale por WhatsApp es el mismo que sin tema.
- **Con «reducir movimiento» activado en el celular no se mueve nada:** ni animaciones, ni visitante, ni partículas.
- **El tema se elige al abrir la página:** quien tenga la página abierta a la medianoche del 24 ve el festejo de Nochebuena («¡Feliz Navidad!») y, al recargar, ya ve la Navidad nueva. Pasa igual con el resto de los temas.

## Qué se ve

La cabecera se vuelve **la mañana de Navidad**: rojo cereza, oro y verde pino sobre un fondo borravino con resplandor cálido, en modo oscuro; en modo claro, crema con nieve azul hielo (y el oro y el rojo más oscuros, para que se lean). Tu logo nuevo aparece en la cabecera, en el pie y en «Mi cuenta».

- **Detrás del logo:** rayos de luz que giran despacio y un resplandor cálido.
- **La nieve:** 34 copos en tres planos (7 grandes y desenfocados cerca, 12 medianos y 15 chicos lejos) y 10 motas de oro que suben.
- **El paisaje:** en el pie de la cabecera, lomas nevadas con abetos de luces, regalos, bastones de caramelo y dos farolas (64 px de alto en el celular, 80 px en pantallas grandes), con luces y destellos que titilan. Arriba, una guirnalda de pino con focos de colores que se encienden por turnos.
- **Sobre el logo:** **17 focos en el aro que se encienden en tanda**, como una ola de luz que le da la vuelta por arriba cada 3,6 segundos; la estrella del árbol brilla y hay destellos en los moños, las bolas y los copos de la cinta.
- **Los detalles:** un sello inclinado **«🎅 Felices Fiestas»**, emojis en los títulos de la carta (🍔 🎁 🍽️ 🍕 🎅 🍟 🥤 🕯️) y en los paneles (🛍️ carrito, 🔔 avisos, 🎅 «Mi cuenta», ⭐ ingresar, 🎁 registro), una tira de pino con luces en el borde de cada tarjeta del menú y del pie, y un destello que titila junto a cada título.
- **Cuenta regresiva hasta Año Nuevo:** una etiqueta arriba a la derecha que dice «🎆 Faltan 6d 12:00:00» y baja segundo a segundo hasta las 00:00 del 1° de enero (en los últimos 10 segundos aparece un número grande por segundo, con su tic-tac). Como el tema dura solo el 25 y el 26, ese festejo de medianoche solo se vería en vivo si alguien dejara la página abierta hasta esa noche.
- **Al tocar el logo:** dos aros de luz (oro y cereza), estrellitas ✦, copos ❄ y chispas de los colores de las luces, con una escala de celesta que sube y cascabeles.
- **Al tocar «Agregar al carrito»:** un 🎄 sale volando en arco hasta el carrito, que rebota al recibirlo.

## Visitante: Papá Noel pasa en su moto de reparto

Unos segundos después de abrir la página (entre 8 y 14) y después más o menos cada minuto (entre 60 y 95 segundos), **pasa Papá Noel en su moto** (10,8 segundos): cruza la pantalla **por abajo**, de izquierda a derecha o de derecha a izquierda (al azar), sobre un camino de nieve, con la caja **«Z18»** atrás, el faro prendido, las ruedas girando, el pompón del gorro al viento y nieve que levanta la rueda. En el centro de la pantalla **salta una lomita de nieve** (con un «**¡Jo, jo, jo!**» en el aire) y la caja **suelta un regalo 🎁** que cae adelante. Suena «Jingle Bells» en celesta, cascabeles, el motorcito y una bocinita («¡pip, pip!») al entrar.

- Nunca pasa con un panel abierto (carrito, «Mi cuenta», avisos…), con la pestaña en segundo plano ni con «reducir movimiento», y **no recibe toques**: no bloquea nada. Va por delante de la página y de la barra de categorías, pero por debajo de los paneles.
- La moto se escala con la pantalla: 176 px de ancho en un celular chico, unos 180 px en un celular común y 290 px en escritorio. La caja se lee siempre derecha («Z18»), vaya para donde vaya.

## Sonido (apagado de fábrica, como en los otros temas)

- Sigue el botón **🔊** de abajo a la izquierda (y la fila **«Sonido del tema»** en «Mi cuenta»): sale apagado y cada cliente lo prende si quiere. **No hay archivos de audio:** todo se fabrica en el aparato en el momento, así que no pesa nada y no hay nada que subir.
- La Navidad nueva suena a **celesta (tipo carillón) y cascabeles**: al prender el sonido, al tocar «Agregar», al tocar el logo, con los destellos del logo y con la moto: «Jingle Bells» (unos 9 segundos, en cuatro frases de dos compases que se piden justo a tiempo), cascabeles, el motorcito, la bocinita, el «¡jo, jo, jo!» en lo más alto del salto y tres notas que suben cuando cae el regalo.
- **En un iPhone con el modo silencio puesto no suena** (es una regla de Apple para toda la web).

## Ver la Navidad nueva antes del 25

Agregá **`?evento=navidadnueva`** al final de la dirección: https://z18-web.vercel.app/?evento=navidadnueva

Vale **solo para esa pantalla**: no se guarda y no cambia nada para los demás clientes. Si un cliente apagó ese tema desde «Mi cuenta», sigue apagado. (Para comparar, la Navidad de siempre se ve con `?evento=navidad` y la Nochebuena con `?evento=nochebuena`; los otros temas, con `anionuevo`, `reyes`, `verano`, `carnaval` y `estreno`.)

**Papá Noel no se puede adelantar:** sale solo, entre 8 y 14 segundos después de abrir la página (y no si hay un panel abierto o la pestaña está en segundo plano).

## Cambiar días o textos (todo está en `event-manager.js`)

- **El día:** buscá `CALENDARIO` (línea 88). La Navidad nueva es la línea 92: `{ evento: 'navidadnueva', desde: '2026-12-25', hasta: '2026-12-26' }`; se editan las fechas (formato `AAAA-MM-DD`, las dos incluidas). Una fecha mal escrita se ignora y la web sigue como siempre (no se rompe nada). **Si querés que el 25 y el 26 vuelvan a ser la Navidad de siempre**, cambiá `'navidadnueva'` por `'navidad'` en esa línea y no hace falta tocar nada más.
- **La cuenta regresiva** apunta siempre a las 00:00 del 1° de enero (línea 624, `hasta: [anio, 1, 1]`) y no se mueve con el calendario. El calendario está escrito para 2026-2027: para la Navidad del año que viene hay que sumar su línea (la cuenta regresiva ya sabe sola en qué año está).
- **Cada cuánto pasa Papá Noel:** `HORARIO` (línea 1564), en segundos; buscá dentro de esa línea `navidadnueva: { primera: [8, 14], cada: [60, 95] }`. `primera` es cuándo sale el primero tras abrir la página y `cada` el tiempo entre uno y otro. Números más grandes = menos visitas. (La duración de la moto, 10,8 segundos, **no conviene tocarla sola**: la moto, la melodía, el salto y el regalo están sincronizados entre sí.)
- **El texto del sello:** `sello: '🎅 Felices Fiestas'` (línea 548).
- **Apagar todo en cualquier momento:** `const activeEvent = null;` (línea 80). Con `'calendario'` (como queda) manda el calendario.
- **El logo:** si querés cambiarlo, reemplazá `logo-navidadnueva.webp` (512 × 512, con fondo transparente) sin cambiar el nombre.

## Subir y probar

Subí los 3 archivos, esperá a que Vercel publique (uno o dos minutos) y abrí **https://z18-web.vercel.app/?evento=navidadnueva**. Mirá:
1. La **cabecera**: el logo nuevo, los rayos detrás, la nieve, el paisaje con sus farolas, la ola de focos alrededor del aro, el sello y la cuenta regresiva. Probala también en modo claro.
2. Tocá **🔊** (con el volumen del celular arriba): tiene que sonar y el botón queda latiendo. Tocá el **logo** y tocá **«Agregar»**: el 🎄 tiene que volar hasta el carrito.
3. Esperá entre 8 y 14 segundos con la página abierta y sin paneles: tiene que pasar Papá Noel en su moto, saltar la lomita y soltar el regalo.
4. «Mi cuenta» → apagá y prendé el tema y el sonido.
5. Hacé un pedido de prueba hasta el botón de WhatsApp: el mensaje tiene que salir igual que siempre.
6. Abrí la web **sin** el `?evento=`: hasta el 24 de diciembre tiene que verse como hoy (Navidad, y Nochebuena el 24).

Los clientes que ya visitaron la web ven todo desde su próxima visita (la web pide primero lo último a internet).

## Cómo se probó

Navegador real, celular y escritorio, sobre estos mismos archivos y con un reloj simulado para las fechas:

- **Las pruebas nuevas de la Navidad nueva (187 verificaciones, todas bien):** que el tema se vea con su logo en la cabecera, el pie y «Mi cuenta» (y que, si el archivo faltara, queden los logos de siempre y la consola avise cuál falta); la cuenta regresiva, sus últimos 10 segundos y que no se festeje de golpe si abrís pasada la hora; la nieve, el paisaje y los 17 focos (que cada uno esté dentro del dibujo del logo y que la ola recorra el aro en orden); que nada se desborde ni tape un clic a 320, 360, 390, 412, 600, 768, 1024, 1280 y 1920 px, en oscuro y en claro; «reducir movimiento»; **Papá Noel en la moto, medido en celular chico, celular común y escritorio y en los dos sentidos** (que entre entera, que las ruedas apoyen en el camino, que la lomita esté en el centro, que el «Z18» nunca salga espejado, el salto, el globo, el regalo, que dure 10,8 segundos y se vaya sin dejar restos); el horario de las visitas; el vuelo del 🎄 y el show del logo; el interruptor del cliente (incluida la herencia del «Tema de Navidad»); y la medianoche.
- **El calendario (115 instantes, todos bien):** comparé el sitio nuevo con el publicado en el cambio de cada día del calendario y al mediodía de cada día entre el 18 de noviembre y el 12 de febrero (y unos cuantos instantes sueltos). **Solo el 25 y el 26 de diciembre son distintos.** Además probé el cambio de día con celulares configurados en seis zonas horarias (Samoa Americana y Kiritimati, que son las más extremas, y también Tokio, Los Ángeles, Madrid y Montevideo): en todas, el 24 termina y el 27 empieza a las 00:00 de Montevideo (36 de 36 bien).
- **El sonido (sin parlantes, midiéndolo):** fabriqué y medí cada sonido del tema, uno por uno, y las notas de «Jingle Bells» (las 25 del estribillo, cada una en su tono y a su hora, con el espectro), el acompañamiento, la bocina (dos tonos de una tercera mayor), el «jo, jo, jo» (tres sílabas con la voz en la zona de la «o»), el motorcito (el volumen late 24 veces por segundo) y los cascabeles: ninguno sale vacío, con valores inválidos ni se pasa del volumen (43 verificaciones, todas bien). Durante una visita completa no se pierde ningún golpe del motorcito ni de los cascabeles.
- **El pedido, con clics reales:** con el tema puesto, agregar, abrir el carrito, completar el nombre y llegar a «Enviar por WhatsApp» (nada lo tapa) en celular y escritorio, en oscuro y en claro, y que el texto del pedido sea idéntico al de la web sin tema (20 verificaciones, todas bien).
- **Que se lea todo (contraste):** medido sobre los píxeles que se dibujan de verdad. En modo oscuro **todo** el texto cumple el nivel AA, salvo el botón de Facebook, que es de color de marca y es igual en todos los temas. En modo claro, la Navidad nueva no suma ningún texto flojo que no tengan ya Navidad, Nochebuena o Año Nuevo, ni la Nochebuena uno que no tengan Navidad o Año Nuevo (34 verificaciones, 17 por cada tema nuevo, todas bien).
- **Capturas de referencia:** guardé 5 capturas de la cabecera de la Navidad nueva con «reducir movimiento» (celular y escritorio, cada uno en oscuro y en claro, y tablet en oscuro) y las de Nochebuena de la entrega anterior; las pruebas comparan contra ellas: si algo cambia por accidente, se nota (10 de 10 idénticas, 0 píxeles de diferencia).
- **Que lo nuevo no pise nada (24 verificaciones, todas bien):** en `styles.css` todo lo nuevo es una sección aparte («EVENTO · NAVIDAD NUEVA», 59 reglas, todas cuelgan de `html[data-evento="navidadnueva"]`) y, sin ella, el archivo es **idéntico byte a byte** al publicado; en `event-manager.js` de las 2.063 líneas que ya estaban solo se tocaron 11 (el calendario, lo que vuela al carrito, el estallido del logo, el horario y el mapa de visitantes, el tope de sonidos —que sigue siendo 44 para todos los temas menos el nuevo—, el interruptor del cliente y cuatro comentarios), no se perdió ninguna declaración y lo agregado no llama a ningún sitio externo, no hace pedidos de red ni guarda nada en el aparato. También recompilé Tailwind con la misma receta del encabezado de `tailwind.css` (3 verificaciones): da lo mismo que lo publicado, así que **`tailwind.css` no hay que regenerarlo**.
- **Todo lo anterior sigue igual (166 verificaciones, todas bien):** comparé contra tu web de hoy, tema por tema, el decorado, los estilos, las capturas de pantalla (celular y escritorio, oscuro y claro), los sonidos, los visitantes, la medianoche y los días sin tema: los otros siete temas quedaron idénticos (con 28 capturas comparadas píxel por píxel, todas iguales). Además volví a correr entera la batería de la Nochebuena (124 verificaciones y 6 del audio, todas bien). (Los sonidos con ruido no salen idénticos al bit en cada pasada, así que los comparé por volumen, duración y forma.)
- **Roturas a propósito:** rompí el código de 46 maneras distintas, de a una por vez y en una copia (la Navidad nueva corrida un día, Año Nuevo pisándola, el logo con otro nombre, la cuenta regresiva apuntando al 2 de enero, quien apagó la Navidad de siempre viendo la nueva, los focos encendidos todos a la vez, la moto que dura 7 segundos, el «Z18» espejado, el salto chiquito, una nota desafinada de «Jingle Bells», un acorde cambiado, el tope de sonidos, un color distinto en el fondo oscuro, un rojo sin contraste en modo claro…, y las de la Nochebuena y los otros temas) y **las pruebas notaron las 46**. En la primera pasada tres se les escaparon, y sirvió: una era una rotura que en realidad no cambiaba nada (el calendario resuelve los solapes por orden), otra la había lanzado sin los temas de referencia, y la tercera mostró un hueco real de mis pruebas (el tope de sonidos que comparten todos los temas no lo vigilaba nadie); además, al adaptar la prueba de contraste a la Navidad nueva había dejado sin vigilar el contraste de Nochebuena, y una rotura lo delató. Cerré esos huecos y repetí: ahora las 46 se detectan.
- **Simulación de subida:** armé una copia del repo de GitHub de hoy (commit `8743954`), le subí encima solo estos 3 archivos (marca exactamente 2 modificados y 1 nuevo) y pasé toda la batería sobre esa copia.

Una cosa que encontré en el camino y que **no es de esta entrega**: con «reducir movimiento» el cohete extra de Nochebuena y de Año Nuevo sigue subiendo (la web publicada también lo hace) y, en mis comparaciones de píxeles, eso aparecía como una diferencia que no era del código nuevo. Lo resolví en la prueba (congelo las animaciones en el mismo instante antes de comparar), no en la web: no cambié nada del decorado de esos temas.

## Peso (te lo digo sin vueltas)

`event-manager.js` pasó de 225 KB a 289 KB (ya comprimido, de 62 a 79 KB) y `styles.css` de 130 KB a 145 KB (de 22,2 a 23,6 KB): **unos 18 KB más la primera vez que alguien abre la web** (después queda guardado en el aparato). El logo nuevo pesa 122 KB, y solo lo baja quien abre la web con la Navidad nueva puesta. `event-manager.js` se carga en el `<head>` y crece con cada tema que se suma (todos los temas viajan en el mismo archivo), así que en una conexión lenta se nota un poco. Si más adelante querés, se puede partir en un archivo por tema para que cada visita baje solo el del día; no lo hice porque cambia cómo se carga la web y no corresponde a esta entrega.

## Lo que no pude hacer

- **No pude escuchar los sonidos:** no tengo parlantes. Los verifiqué midiéndolos (volumen, notas, tiempos, que no se corten ni distorsionen), pero **cómo suenan lo tenés que juzgar vos**. Ojo con el «jo, jo, jo»: es sintetizado, no una voz grabada, y puede sonar a robot simpático; «Jingle Bells» está en timbre de celesta, no es una grabación.
- **No lo vi en un celular real ni en tu Vercel:** lo vi en el navegador de pruebas, en celular, tablet y escritorio, en oscuro y en claro, y miré la moto cuadro a cuadro en los dos sentidos.
- **La medianoche del 1° en vivo no la pude ver con el reloj de verdad:** la probé con un reloj simulado (los «tic», el brindis, el cartel). Y como el tema se apaga el 26, casi nadie la va a ver.
- **En modo claro hay textos de bajo contraste que ya estaban así** en los otros temas (por ejemplo el verde de WhatsApp, de más o menos 2 a 1): no los toqué.
- **No volví a correr las pruebas viejas del carrito, la cocina ni las reglas de Firestore:** mi espacio de trabajo se reinició y esas pruebas ya no están. No hacía falta tocarlas porque ninguno de esos archivos cambia (siguen idénticos a los publicados), y el recorrido del pedido lo cubrí con una prueba con clics reales.
- Las fechas de **Carnaval siguen siendo aproximadas** (ver la tabla).
