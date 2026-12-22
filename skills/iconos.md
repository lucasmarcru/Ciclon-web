# Skill: añadir un icono nuevo

La web usa una versión **reducida** de Material Symbols Rounded (`fonts/material-symbols-subset.woff2`, 6 KB) que solo contiene los iconos que ya están en el HTML. Un icono nuevo se verá como texto (por ejemplo, la palabra "favorite") hasta que actualices la fuente.

## Opción A — rápida (sin herramientas)
Añade en el `<head>` de las páginas que lo usen:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,300,0,0">
```
Necesita conexión a internet.

## Opción B — regenerar la fuente reducida
1. Busca el nombre del icono en https://fonts.google.com/icons.
2. Descarga `material-symbols-rounded.woff2` del paquete npm `material-symbols`.
3. Con Python y `fonttools`, fija el peso (`wght=300, FILL=0, GRAD=0, opsz=24`) y crea un subconjunto con las ligaduras de **todos** los iconos que usa la web, más el nuevo. El procedimiento seguido está descrito en `HISTORIAL.md` (sesión 1).
4. Sustituye `fonts/material-symbols-subset.woff2`.
