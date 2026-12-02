# Z18 · Temporada: Año Nuevo, Reyes, Verano y Carnaval, con sonido y visitantes

Son **6 archivos**, completos, para subir a la **raíz del repo de la web** (al lado de `logo.webp`):

- **Reemplazan** a los que ya están: **`event-manager.js`** y **`styles.css`**.
- **Nuevos** (son tus 4 logos, pasados a WebP de 512 × 512 con fondo transparente, de 106 a 122 KB cada uno): **`logo-anionuevo.webp`**, **`logo-reyes.webp`**, **`logo-verano.webp`** y **`logo-carnaval.webp`**.

Nada más: no cambian `index.html`, `app.js`, `tailwind.css`, `sw.js`, `vercel.json`, las fotos, el panel de cocina, Firebase ni las reglas de Firestore. Este `LEEME.md` no se sube.

## Qué hace

- **Cada tema se prende y se apaga solo, por fecha** (hora de Montevideo, las dos fechas incluidas). No hay que subir nada ningún día: manda el calendario que queda escrito en `event-manager.js`.

  | Del… | al… | Tema |
  |---|---|---|
  | jue 26 de nov | sáb 26 de dic | 🎄 Navidad (la que ya está, ahora con sonido y la visita de Papá Noel) |
  | dom 27 de dic | sáb 2 de ene | 🎆 Año Nuevo |
  | dom 3 de ene | mié 6 de ene | 👑 Reyes |
  | jue 7 de ene | jue 21 de ene | ☀️ Verano |
  | vie 22 de ene | mar 9 de feb | 🥁 Carnaval |
  | mié 10 de feb | dom 28 de feb | ☀️ Verano otra vez |
  | después | | la web de siempre, sin tema |

  **Ojo con Carnaval:** puse del 22 de enero al 9 de febrero (los feriados son el lunes 8 y el martes 9) **como fechas aproximadas**. Cuando salga el calendario oficial se corrigen en una línea (más abajo).
- **Cada cliente puede apagar el tema** desde «Mi cuenta» (hay un interruptor con el nombre del tema en curso). Apagarlo vale solo para ese tema.
- **Los precios, el carrito, los pedidos y la cocina funcionan exactamente igual.** Nada cambia de lugar ni de tamaño y el decorado no se puede tocar (no tapa botones).
- **Con «reducir movimiento» activado en el celular no se mueve nada:** ni animaciones, ni visitantes, ni partículas.

## Qué se ve en cada tema

Cada uno tiene su logo en la cabecera, en el pie y en «Mi cuenta», un sello inclinado, un brillo que cruza el logo de vez en cuando, destellos sobre el dibujo, emojis en los títulos de la carta y chispas del color del tema al tocar «Agregar al carrito» (en modo oscuro y en modo claro).

- **🎆 Año Nuevo** — noche de fuegos artificiales de cuatro formas, copas de las que suben burbujas de champagne, guirnalda de luces y estrellitas. Hay una **cuenta regresiva** hasta la medianoche del 1 de enero («Faltan 3d 04:12:09»); en los últimos 10 segundos el cartel late a cada segundo y, si estás con la página abierta cuando llega la hora, aparece **«🎆 ¡Feliz 2027!»** con fuegos extra.
- **👑 Reyes** — cielo de estrellas de cuatro puntas, estrellas fugaces, dunas con **la caravana de los tres reyes en camello** cruzando despacio, polvo de oro que sube y el destello grande de la **estrella de Belén**. También con cuenta regresiva (hasta el 6 de enero: «👑 ¡Hoy es Reyes!»).
- **☀️ Verano** — un sol con resplandor y rayos que giran muy despacio detrás del logo, palmeras en las esquinas que se mecen, gaviotas que cruzan y olas abajo.
- **🥁 Carnaval** — reflectores que barren la cabecera, banderines colgados que ondean, serpentinas y confeti de tres formas.
- **🎄 Navidad** — el decorado de siempre; suma sonido, el vuelo del regalito al carrito y la visita de Papá Noel.
- Al **tocar el logo** hace un pequeño show (fuegos, ola, tambores…) y al **tocar «Agregar al carrito»** el emoji del tema (🥂 ⭐ 🍦 🎊 🎁) sale volando en arco hasta el carrito, que rebota al recibirlo.

## Visitantes: cada tanto pasa alguien famoso del tema

Unos segundos después de abrir la página, y después más o menos cada minuto (entre 50 y 110 segundos, según el tema), cruza la pantalla:

- **🎄 Papá Noel** en su trineo con renos (el de adelante, Rudolph, con la nariz encendida): suenan cascabeles, un «¡jo, jo, jo!» a mitad de camino y deja caer un regalo.
- **🎆 Una bengala** que escribe el año nuevo con chispas («2027»).
- **👑 La estrella de Belén**, un cometa con cola dorada.
- **☀️ Una pelota de playa** que cruza rebotando.
- **🥁 Una comparsa de carnaval** marchando por abajo.

Nunca pasan con un panel abierto (carrito, «Mi cuenta», avisos…), con la pestaña en segundo plano ni con «reducir movimiento», y **no reciben toques**: no bloquean nada. Van por delante de la página y de la barra de categorías, pero por debajo de los paneles.

## Sonido (apagado de fábrica)

- Aparece un botón **🔊** abajo a la izquierda (y una fila **«Sonido del tema»** en «Mi cuenta»). **Sale apagado**: cada cliente lo prende si quiere y su elección queda guardada en su aparato.
- **No hay archivos de audio:** todo se fabrica en el aparato en el momento (como un sintetizador), así que no pesa nada y no hay nada que subir. El navegador no deja sonar hasta que el cliente toca algo, y esta web lo respeta: el audio se crea recién con el primer toque.
- Suena **lo que se ve, cuando se ve**: cascabeles y campanitas en Navidad; cohetes que silban y estallan, tic-tac en los últimos 10 segundos y un brindis a medianoche en Año Nuevo; campanas y estrellas fugaces en Reyes; olas, gaviotas y la pelota que rebota en Verano; tambores y pito en Carnaval. Y al tocar «Agregar», el logo o el carrito. Con la pestaña en segundo plano se calla.
- **En un iPhone con el modo silencio puesto no suena** (es una regla de Apple para toda la web).

## Ver un tema antes de su fecha

Agregá **`?evento=nombre`** al final de la dirección:

- https://z18-web.vercel.app/?evento=anionuevo
- https://z18-web.vercel.app/?evento=reyes
- https://z18-web.vercel.app/?evento=verano
- https://z18-web.vercel.app/?evento=carnaval

(también `navidad` y `estreno`). Vale **solo para esa pantalla**: no se guarda y no cambia nada para los demás clientes. Si un cliente apagó ese tema desde «Mi cuenta», sigue apagado.

## Cambiar días o textos (todo está en `event-manager.js`)

- **Los días:** buscá `CALENDARIO` (línea 88). Cada línea es `{ evento: 'carnaval', desde: '2027-01-22', hasta: '2027-02-09' }`; se editan las dos fechas (formato `AAAA-MM-DD`, las dos incluidas). Una fecha mal escrita se ignora y la web sigue como siempre (no se rompe nada).
- **Cada cuánto pasan los visitantes:** `HORARIO` (línea 1248), en segundos: `primera` es cuándo sale el primero tras abrir la página y `cada` el tiempo entre uno y otro. Números más grandes = menos visitas.
- **El texto de un sello:** buscá `sello:` (por ejemplo `'🎆 Feliz Año Nuevo'`).
- **Apagar todo en cualquier momento:** `const activeEvent = null;` (línea 80). Con `'calendario'` (como queda) manda el calendario.

## Subir y probar

Subí los 6 archivos, esperá a que Vercel publique (uno o dos minutos) y recargá. **Hasta el 26 de diciembre rige Navidad**, así que para ver los temas nuevos usá los enlaces con `?evento=`. Mirá:
1. La **cabecera** con su logo, el decorado y el sello. Probalo también en modo claro.
2. Tocá **🔊**: tiene que sonar algo (con el volumen del celular arriba) y el botón queda latiendo. Tocá **«Agregar»** y el emoji tiene que volar hasta el carrito.
3. Esperá unos segundos con la página abierta y sin paneles: tiene que pasar el visitante.
4. «Mi cuenta» → apagá y prendé el tema y el sonido.

Los clientes que ya visitaron la web ven todo desde su próxima visita (la web pide primero lo último a internet).

## Cómo se probó

Navegador real, celular y escritorio, sobre estos mismos archivos:

- **Las pruebas nuevas de la temporada (816 verificaciones, todas bien):** que cada tema arranque a las 00:00 de su primer día y termine a las 24:00 del último, y que dé lo mismo la zona horaria del celular; que con el interruptor general apagado, una fecha mal escrita o un calendario roto **la web no se rompa**; los logos (cabecera, pie y «Mi cuenta», sin pedidos que den 404); el decorado, el sello y que al apagar el tema no quede nada; la cuenta regresiva y su brindis; las chispas y el vuelo al carrito; «reducir movimiento»; que nada se mueva ni se desborde a 320, 360, 390, 768, 1280 y 1920 px; que **todos los textos de la web se lean bien** (contraste) en oscuro y en claro con el decorado en movimiento; que el decorado no tape ningún clic.
- **El sonido:** que salga apagado, que el audio se cree recién con un toque, que la elección quede guardada, que cada sonido de cada tema se fabrique y se **mida** sin parlantes (sin cortes ni distorsión, ni valores inválidos), que las campanitas toquen la **nota que tienen que tocar** (se mide su frecuencia), que haya un tiempo mínimo entre sonidos y un tope de voces que **nunca se lleve el brindis de medianoche**.
- **Los visitantes:** que la capa no reciba toques, que cada visita se vaya sola y no deje restos, que no pasen con un panel abierto ni con «reducir movimiento», y que apagar el tema los corte.
- **Todo lo anterior sigue igual** (535 de la web rápida e instalable, 138 del carrito y los pedidos, 534 del panel de cocina, 16 punta a punta, 151 de Navidad, 245 de Neón y 779 de las reglas de Firestore, todo bien) y la comparación pantalla por pantalla contra lo que hoy está publicado da **38 pantallas idénticas** (con el sonido y los visitantes escondidos, que son lo único nuevo que se ve).
- **Roturas a propósito:** rompí el código de 34 maneras distintas, de a una por vez y en una copia (sonido prendido de fábrica, audio creado al abrir la página, el botón 🔊 mal ubicado, visitantes que tapan los clics o que pasan con el carrito abierto, el brindis de medianoche perdido, chispas sin estilo, notas desafinadas, efectos sin tope, etc.) y **las pruebas notaron las 34**. A tres se les habían escapado la primera vez (que no hubiera tope de piezas en pantalla, las chispas sin estilo y las notas desafinadas): reforcé esas pruebas y ahora también las notan.
- **Simulación de subida:** armé una copia del repo de GitHub de hoy (el commit `bc4e901`, 63 archivos), le subí encima solo estos 6 archivos y pasé las pruebas sobre esa copia: todos los archivos de la web quedan idénticos a los probados y dieron bien la web rápida (520), el pedido (138), Navidad (151), Neón (245) y la temporada (814 en esa tanda). Después solo reforcé pruebas (por eso la temporada ahora suma 816): no toqué ninguno de los 6 archivos.

Por el camino las pruebas encontraron **tres fallas mías** y ya están corregidas en estos archivos: las chispas de «Agregar» se habían quedado sin estilo (no se veían), el brindis de medianoche se podía perder si justo sonaban muchos fuegos a la vez, y había una dirección web escrita en un comentario del código.

## Peso (te lo digo sin vueltas)

`event-manager.js` pasó de 45 KB a 183 KB (ya comprimido, de 14,5 a 54 KB) y `styles.css` de 61 KB a 116 KB (de 15,1 a 20,8 KB): **unos 45 KB más la primera vez que alguien abre la web** (después queda guardado en el aparato). Es el precio de tanto decorado, sonido y visitantes: todo va dentro del código, sin imágenes ni audio aparte. `event-manager.js` se carga en el `<head>`, así que en una conexión lenta se nota un poco. Cuando termine febrero la web vuelve a la de siempre, pero el archivo sigue pesando: si querés, para esa fecha lo aligero.

## Lo que no pude hacer

- **No pude escuchar los sonidos:** no tengo parlantes. Los verifiqué midiéndolos (volumen, que no se corten ni distorsionen, que no se acumulen y que nazcan después de un toque), pero **cómo suenan lo tenés que juzgar vos**. Ojo con el «jo, jo, jo» de Papá Noel: es sintetizado, no una voz grabada, y puede sonar a robot simpático. Si alguno no te gusta, se ajusta o se saca sin tocar nada más.
- **No lo vi en un celular real ni en tu Vercel:** lo vi en el navegador de pruebas, en celular y en escritorio, en oscuro y en claro.
- Las fechas de **Carnaval son aproximadas** (ver arriba).
