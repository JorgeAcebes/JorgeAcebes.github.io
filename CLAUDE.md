# CLAUDE.md — Jorge Acebes

Guía para **Claude Code** y agentes de Anthropic. Este archivo y [AGENTS.md](AGENTS.md) son los documentos de especificación técnica del repositorio.

Idioma del proyecto y de la comunicación: **español**. Responde en español salvo que se indique lo contrario.

## Stack y arquitectura

Sitio estático hecho con **Astro 5** (`astro.config.mjs`, `output: 'static'`, `site: 'https://jorgeacebes.github.io'`), CSS plano (`src/styles/tally.css`) y despliegue automático en **GitHub Pages** (`.github/workflows/deploy.yml`).

- `src/data/site.ts`: Fuente única de verdad con todos los textos bilingües (`es`/`en`), `SITE`, `PROJECTS` y `TIMELINE`.
- `src/layouts/SiteLayout.astro`: Layout compartido, SEO (`canonical`, OG, Twitter, verificación de Google Search Console), cabecera con logo `#brandLogo`, navegación, footer con 4 redes sociales, script de idioma (`navigator.languages` → `es` o `en`) y gesto secreto de 5 toques.
- `src/pages/index.astro`: Página principal con titular y los 4 proyectos públicos destacados (`featured && !private`).
- `src/pages/projects.astro`: Catálogo filtrable y buscable. Muestra solo proyectos públicos por defecto o todos cuando `sessionStorage.ja_lab === '1'`.
- `src/pages/timeline.astro`: Cronología filtrable (`education`, `work`, `volunteering`, `award`).
- `src/pages/lab.astro`: Ruta oculta (`noindex, nofollow`, bloqueada en `public/robots.txt`) con los proyectos privados.
- `public/apps/`: Mini-apps HTML/JS autocontenidas (`headsup`, `led`, `random`, `renfe`), cada una con `index.html`, `datos.js` e `icon.svg`.
- `public/proyectos/`: Archivos estáticos de proyectos (documentación, capturas, instaladores, PDFs).

## Reglas clave

- Mantener todo el contenido y traducciones (`es` / `en`) centralizados en `src/data/site.ts`.
- **No** enlazar `/lab/` desde páginas públicas ni incluirla en `public/sitemap.xml`.
- **No** usar flechas (`→`, `↗`) ni texto `"Abrir"` en la interfaz visible.
- **No** añadir TikTok; deben mantenerse exactamente 4 enlaces sociales en `.profiles` (YouTube, GitHub, LinkedIn, X).
- El modo privado usa exclusivamente `sessionStorage` (`ja_lab = '1'`), activado mediante 5 toques rápidos (<2 s) en `#brandLogo` o visitando `/lab/`.
- Mantener las apps de `public/apps/` completamente aisladas del layout de Astro.
- Si se añade una página pública nueva, actualizar `public/sitemap.xml`.

## Cómo comprobar (obligatorio tras cambios)

```bash
npm run build
python tests/verify_tally.py
```

Si cambias textos, conteo de proyectos, hitos de timeline o comportamiento de `/lab/`, asegúrate de mantener sincronizado `tests/verify_tally.py` y verifica que imprime `desktop OK` y `mobile OK` con 0 errores de consola.
