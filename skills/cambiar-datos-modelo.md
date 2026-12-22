# Skill: cambiar un dato o un precio de un modelo

**Por qué existe:** el error más grave que tenía el diseño original era que el mismo coche tenía datos distintos en cada página. Esta skill evita que vuelva a pasar.

## Dónde aparece cada dato
| Dato | Archivos |
|---|---|
| Autonomía, 0-100, potencia | `index.html` (cifras), `modelos.html` (tarjetas y comparador), `ciclon-X.html` (cifras, ficha técnica, texto de bandas), `configurador.html` (opciones y visor), `marca.html` (cronología), `js/modules/configurator.js` (`MODELS`) |
| Batería, maletero | `modelos.html` (comparador), `ciclon-X.html`, `configurador.js` |
| Precio | `configurador.html` (opciones), `configurador.js` (`MODELS.price`) |

## Pasos
1. Busca el valor antiguo en todo el proyecto: en VS Code, `Ctrl + Shift + F` (por ejemplo, `620`).
2. Cambia **todas** las apariciones que se refieran a ese modelo, sin tocar las de otros modelos.
3. Actualiza la tabla de [`AGENTS.md`](../AGENTS.md).
4. Si cambia un precio, comprueba el total del configurador con los paquetes que vienen marcados.
5. Apunta el cambio en `HISTORIAL.md` y haz un commit: `content: actualizar potencia del Ciclón 2`.
