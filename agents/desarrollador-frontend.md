# Agente: Desarrollador front-end

**Herramienta:** Claude (Anthropic), con un entorno de pruebas propio (terminal y navegador sin interfaz).
**Fases:** Sesión 1 (web completa), Sesión 2 (transición) y Sesión 3 (efectos vanilla).

## Misión
Convertir el diseño de Figma y el prompt técnico (`docs/prompt-web-ciclon.md`) en una web estática completa, navegable, responsive y animada.

## Entradas
- El Figma corregido (estructura, textos, colores, tipografías, imágenes).
- El prompt técnico: páginas, datos de los modelos y efectos.
- El enunciado de la PEC 6.

## Decisiones técnicas
| Decisión | Motivo |
|---|---|
| HTML, CSS y JS sin compilación | Se abre con doble clic y se publica en GitHub Pages sin pasos extra |
| Scripts clásicos con `defer`, no ES modules | Los ES modules no funcionan desde `file://` |
| Espacio de nombres `CICLON` y un módulo por funcionalidad | Código ordenado y fácil de revisar por el alumno |
| GSAP + ScrollTrigger + SplitText y Lenis, en copia local | Animaciones de scroll complejas y funcionamiento sin conexión |
| Efectos "awards" en vanilla | Petición expresa del alumno |
| Fuentes en local y fuente de iconos reducida | Funciona sin internet; los iconos pasan de 4,6 MB a 6 KB |
| `fromTo` con valores finales explícitos | Con `from()` algunos bloques se quedaban invisibles |

## Salidas
- `index.html`, `modelos.html`, `ciclon-1/2/3.html`, `configurador.html`, `marca.html`, `contacto.html`
- `css/styles.css` (18 secciones con índice)
- `js/main.js` y `js/modules/*.js`

## Límites
- No escribe la comparación con el proyecto manual ni los cambios manuales del alumno.
- El color del configurador no cambia la foto, porque no hay imágenes de cada color.
