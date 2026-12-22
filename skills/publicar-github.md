# Skill: subir a GitHub y publicar en GitHub Pages

## 1. Primera vez
```bash
cd ciclon-web
git init
git add .
git commit -m "feat: primera versión de la web CICLÓN generada con IA"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/ciclon-web-ia.git
git push -u origin main
```
(Antes, crea el repositorio vacío en github.com → *New repository*.)

## 2. Commits frecuentes y descriptivos
Un commit por cada cambio con sentido. Formato recomendado: `tipo(zona): qué y por qué`.
| Tipo | Ejemplo |
|---|---|
| `feat` | `feat(home): añadir túnel de viento en el hero` |
| `fix` | `fix(configurador): evitar desborde a 320 px` |
| `style` | `style: subir etiquetas pequeñas a 11 px` |
| `content` | `content(marca): corregir ubicación del centro técnico` |
| `docs` | `docs: completar comparación con el proyecto manual` |

```bash
git add .
git commit -m "fix(contacto): campos a 16 px para evitar zoom en iPhone"
git push
```

## 3. GitHub Pages
En el repositorio: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**. Tras uno o dos minutos aparece la URL (`https://TU-USUARIO.github.io/ciclon-web-ia/`). Ponla en el README.

## 4. Qué no subir
Ya lo excluye `.gitignore`: archivos del sistema, `node_modules`, `.env` y temporales. El `.gitattributes` normaliza los saltos de línea y marca imágenes y fuentes como binarios.
