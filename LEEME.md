# Entrega 25 · Arreglo de las «papas con cheddar por $50» en el carrito

**Qué subir:** solo `app.js` (el archivo completo) a la raíz del repo, reemplazando el que está. No se toca `index.html`, `styles.css`, `event-manager.js` ni nada más. Este LEEME no se sube.

## Qué pasaba (el bug)

Con **una sola hamburguesa** en el carrito, al tocar «Enviar por WhatsApp» salía «¿Deseas agregar Cheddar y Bacon a tus papas por $50?» aunque no hubiera ninguna papa. Al aceptar, el carrito quedaba así:

| Renglón | Precio |
|---|---|
| Z18 Original | $369 |
| Mejora de papas: cheddar y bacon | $50 |
| **Total** | **$419** |

O sea: las «papas» costaban $50 en vez de $230 (papas fritas $180 + la mejora $50). Lo comprobé con la web publicada hoy.

Causa, en dos partes:

1. La web daba por hecho que **toda hamburguesa ya trae papas** (por eso ofrecía mejorarlas), aunque no hubiera ninguna en el pedido.
2. La «Mejora de papas» era un renglón **suelto**, sin ninguna relación con las papas. Si después de aceptarla quitabas lo que habías pedido, la mejora se quedaba sola en el carrito (el caso del «solo me sale $50»).

## Cómo funciona ahora

| En el carrito hay… | Al tocar «Enviar por WhatsApp» |
|---|---|
| Una hamburguesa y **ninguna papa** | Pregunta «¿una porción de Papas fritas por $180?». Si acepta, sigue la mejora de cheddar y bacon (+$50) |
| «Papas fritas», combos, milanesas al plato o menú de reclutas (también si son canje de Puntos Z) | Pregunta solo la mejora de cheddar y bacon (+$50) |
| Papas con cheddar y bacon, Salchipapa, Combo Salchipapa | No ofrece nada (ya traen cheddar) |
| Solo bebida, pizza, promo o extras | **No ofrece nada**, sale directo a WhatsApp |

Además:

- **La mejora no puede quedar sola.** Si se quitan las papas, la mejora se va sola y aparece el aviso «Sacamos la mejora de cheddar y bacon: tu pedido ya no tiene papas».
- **Una mejora por porción de papas** (con 1 porción no se puede sumar una 2ª mejora; con 2 combos, sí 2).
- Los carritos guardados de antes (el celular se acuerda del carrito) y «Lo de siempre» de pedidos viejos que traían la mejora suelta se limpian solos.
- Los límites siguen igual: cada oferta deja de aparecer después de 2 «No, gracias».

## Cómo comprobarlo después de subir (2 minutos)

Cuando Vercel termine, recargá la web y probá con el carrito vacío:

1. Solo una hamburguesa → **Enviar** → tiene que preguntar por las papas fritas ($180) y, si aceptás, por la mejora ($50). Total: hamburguesa + $180 + $50.
2. Solo una Coca-Cola → **Enviar** → va directo a WhatsApp, sin preguntar nada.
3. Solo «Papas fritas» → **Enviar** → pregunta la mejora; el total queda en $230.

Si ves el comportamiento viejo, es la copia guardada del navegador: cerrá la pestaña y volvé a abrir.

## Una cosa para decidir

La carta de la web dice, en la sección Hamburguesas, **«Todas incluyen papas fritas»** (en `index.html`, y también en los datos que lee Google). Con tus dos reglas, la web trata a la hamburguesa suelta como «sin papas» y le ofrece las papas. Si de verdad no traen papas, ese texto está desactualizado y conviene cambiarlo. Decime y lo cambio.

Lo que cuenta como papas (y como hamburguesa) está en `app.js`, en un bloque corto junto al carrito (`HAMBURGUESAS_CATS` y `PAPAS_COMUNES_CATS`, alrededor de la línea 478), por si más adelante querés cambiar alguna categoría.

## Cómo se probó

Sobre una copia de tu repo (commit `4350cb0`, el de hoy) con el `app.js` nuevo encima, con clics reales en un navegador de pruebas:

- **Ofertas de papas: 110/110.** Hamburguesa sola, con papas, con bebida, con pizza; bebida, pizza, promo y extras solos; combos, milanesas, menú de reclutas; papas con cheddar; canjes con Puntos Z; doble toque; límite de 2 rechazos; carritos guardados de antes; «Lo de siempre»; celular y escritorio; texto del pedido de WhatsApp con sus totales. La misma prueba **falla contra la web publicada** en el primer caso (la hamburguesa sola con la mejora de $50).
- **25 roturas a propósito, 25 detectadas** (rompí el arreglo de 25 maneras para ver si las pruebas lo notan).
- **Revisión del archivo: 16/16.** Es el único archivo distinto del repo; no se perdió ninguna función; no se agregó ninguna dirección de internet nueva; solo se tocaron las líneas esperadas.
- **Regresión contra lo publicado (temas, capturas, sonidos, visitantes, medianoche): 179/180.** La que no pasó es una sola: en la «medianoche de Nochebuena» las chispas del festejo difieren en 1 (97 contra 98), un azar de la prueba que no tiene nada que ver con el carrito; ese mismo grupo dio 15/15 en tres corridas sueltas, una de ellas comparando la web publicada consigo misma.
- **El pedido con tema puesto: 20/20** (agregar, abrir el carrito, completar los datos, «Enviar» al alcance del dedo y el texto del pedido igual que sin tema).

## Lo que no pude hacer

- No lo vi en un celular real ni en tu Vercel.
- Las pruebas no abren WhatsApp de verdad (se intercepta) y no usan internet: no probé con una cuenta iniciada ni con datos reales del panel de stock. No toqué esa parte del código.
