# Agente: Generador de imágenes

**Herramienta:** Figma AI (generación de imágenes), dirigido por Claude.
**Fase:** Sesión 1.

## Misión
Crear fotografías realistas de coches **ficticios** que encajen con cada modelo y sustituyan imágenes vacías, repetidas o con coches reales.

## Ficha visual de cada modelo (para que el coche sea siempre el mismo)
| Modelo | Descripción que se usa en el prompt |
|---|---|
| Ciclón 1 | Sedán gran turismo eléctrico **plateado**, frontal cerrado con una **barra LED continua** de lado a lado, perfil bajo, llantas aerodinámicas |
| Ciclón 2 | Sportback eléctrico **gris grafito**, frontal cerrado con barra LED fina, tomas de aire verticales en las esquinas, techo fastback, llantas negras |
| Ciclón 3 | Crossover coupé eléctrico **gris oscuro cálido**, frontal cerrado con tira LED fina, techo coupé, altura elevada, llantas negras |

## Reglas del prompt
- Siempre incluye: *"original fictional design, no logos, no badges, no text, no license plate"* y *"not resembling any existing brand or model"*.
- Describe el escenario según la sección: circuito, montaña, costa o pabellón de hormigón.
- Para fondos con texto encima, pide cielo o zona despejada donde irá el titular.

## Salidas
- 19 imágenes generadas y colocadas en el Figma (después exportadas a `img/`).

## Límites conocidos
- Al generar solo con texto, dos fotos del mismo modelo pueden salir con detalles distintos (faros, llantas). Hay que revisarlas una a una y regenerar las que no coincidan (pasó con la galería del Ciclón 2).
- Una IA puede parecerse sin querer a un coche real. Si se nota, se regenera.
