# Guía Universal para Agentes de IA — Jorge Acebes

Este documento (`AGENTS.md`) es la **especificación central y universal** para cualquier agente de IA que trabaje en este repositorio (Claude, Cursor, Copilot, Windsurf, Cline, Gemini/Antigravity, Codex, etc.). Junto con [CLAUDE.md](CLAUDE.md) (orientado a Claude Code), constituye la fuente de verdad documental del proyecto.

El idioma del proyecto y de la comunicación en este repositorio es **español**. Responde y documenta los cambios siempre en español salvo petición expresa en contrario.

---

## 1. Visión General y Stack

Sitio personal estático de **Jorge Acebes** desplegado en **GitHub Pages** (`https://jorgeacebes.github.io`):

- **Framework**: [Astro](https://astro.build/) `^5.7.0` (`output: 'static'`, `trailingSlash: 'ignore'`).
- **Tipado**: TypeScript estricto (`extends: astro/tsconfigs/strict`).
- **Estilos**: CSS plano en `src/styles/tally.css` (sin Tailwind ni frameworks CSS).
- **Fuentes**: Google Sans vía Google Fonts CDN (con fuentes del sistema como reserva).
- **Idiomas (i18n)**: Bilingüe `es` / `en`. El HTML se renderiza por defecto en inglés (`en`) como fallback universal y un script en línea en `<head>` detecta `navigator.languages` para activar español (`es`) cuando el navegador está en español, actualizando `document.documentElement.lang` y los atributos `data-i18n-es`, `data-i18n-aria-es` y `data-i18n-placeholder-es`.
- **Despliegue**: Automático mediante `.github/workflows/deploy.yml` al hacer push a `main` (Node 22, `npm ci`, `npm run build`, despliegue de `dist/` a GitHub Pages).

---

## 2. Estructura del Repositorio

```text
.github/workflows/deploy.yml   # CI/CD: build Astro y deploy a GitHub Pages
astro.config.mjs               # Configuración de Astro (site, output, i18n)
package.json                   # Scripts npm (dev, build, preview, astro)
tsconfig.json                  # Configuración TypeScript estricta
AGENTS.md                      # Especificación universal para agentes de IA
CLAUDE.md                      # Guía adaptada para Claude Code
README.md                      # Documentación general del repositorio
src/
├── data/site.ts               # Fuente única de verdad: textos ES/EN, PROJECTS, TIMELINE, sociales
├── layouts/SiteLayout.astro   # Layout base, SEO/OG, cabecera, footer social, i18n y desbloqueo /lab/
├── pages/
│   ├── index.astro            # Inicio (/): titular + 4 proyectos destacados (públicos)
│   ├── projects.astro         # Proyectos (/projects/): filtros por categoría, búsqueda y vista privada
│   ├── timeline.astro         # Trayectoria (/timeline/): formación, experiencia, voluntariado y distinciones
│   └── lab.astro              # Lab privado (/lab/): noindex, proyectos privados y activación de sesión
└── styles/tally.css           # Hoja de estilos global (minimalista, clara, responsive)
public/
├── apps/                      # Mini-aplicaciones web independientes (HTML + datos.js + icon.svg)
│   ├── headsup/
│   ├── led/
│   ├── random/
│   ├── renfe/
│   └── README.md
├── proyectos/                 # Recursos descargables y documentación de proyectos (PDF, capturas, exe, etc.)
├── favicon.svg
├── google1a776ad5cd116f8b.html# Verificación de Google Search Console
├── manifest.webmanifest       # Metadatos PWA
├── robots.txt                 # Reglas de rastreo (Disallow: /lab/) y referencia al sitemap
└── sitemap.xml                # Sitemap con /, /projects/ y /timeline/
tests/
└── verify_tally.py            # Suite de verificación con Playwright sobre dist/
```

---

## 3. Reglas y Convenciones del Proyecto

1. **Fuente única de contenido (`src/data/site.ts`)**:
   - Todo texto visible, proyecto (`PROJECTS`), hito (`TIMELINE`) y red social (`SITE.socials`) debe definirse en `src/data/site.ts` con versiones `es` y `en` (`Localized`).
   - Los enlaces de redes sociales activos son **4**: YouTube, GitHub, LinkedIn y X (no añadir TikTok).
2. **Interfaz limpia (verificada por tests)**:
   - No incluir caracteres de flecha (`→`, `↗`) en el texto visible.
   - No incluir texto `"Abrir"` en botones/tarjetas de proyecto.
   - Sin desbordamiento horizontal en escritorio (`1440×900`) ni móvil (`390×844`).
3. **Privacidad y modo `/lab/`**:
   - Las páginas públicas (`/`, `/projects/`, `/timeline/`) **no deben enlazar nunca a `/lab/`**.
   - `/lab/` debe mantener `noindex={true}` (`<meta name="robots" content="noindex, nofollow" />`) y permanecer excluida en `public/robots.txt` y `public/sitemap.xml`.
   - El estado de desbloqueo privado vive en `sessionStorage` bajo la clave `ja_lab` (`'1'`).
   - **Gesto secreto**: 5 toques en `#brandLogo` (en menos de 2 segundos) alternan `ja_lab`, muestran `#labToast` y disparan el evento `ja:lab-change`. En `/projects/`, cuando está desbloqueado, se muestran los proyectos privados y aparecen las pestañas `games` y `apps`.
   - Visitar `/lab/` también activa `sessionStorage.setItem('ja_lab', '1')`.
4. **Aplicaciones independientes (`public/apps/`)**:
   - Cada app vive en su propia carpeta autocontenida (`index.html`, `datos.js`, `icon.svg`) sin dependencias compartidas ni referencias al layout principal de Astro.
   - Apps actuales: `headsup`, `led`, `random`, `renfe`.
5. **SEO y GitHub Pages**:
   - Mantener las etiquetas `canonical`, Open Graph, Twitter Card y `google-site-verification` en `SiteLayout.astro`.
   - Al añadir nuevas páginas públicas, actualizar `public/sitemap.xml`.

---

## 4. Comandos y Verificación Obligatoria

```bash
# Desarrollo local
npm run dev

# Compilación de producción (genera dist/)
npm run build

# Previsualización local de dist/
npm run preview

# Verificación automatizada con Playwright (requiere dist/ compilado)
python tests/verify_tally.py
```

`tests/verify_tally.py` levanta un servidor HTTP temporal sobre `dist/` y comprueba en escritorio (`1440×900`) y móvil (`390×844`):
- Carga sin errores de consola ni `pageerror`.
- Ausencia de overflow horizontal, flechas (`→`, `↗`), texto `"Abrir"` y enlaces a TikTok.
- Exactamente 4 enlaces sociales en `.profiles`.
- Inicio (`/`): idioma `es`, titular esperado, 4 elementos en `.work-grid` y sin enlaces a `/lab/`.
- Proyectos (`/projects/`): 6 públicos bloqueados (sin pestañas `games`/`apps`), 17 tras 5 toques en `#brandLogo` (con pestañas `games`/`apps`) y vuelta a 6 al repetir los 5 toques.
- Trayectoria (`/timeline/`): 12 hitos, 1 destacado (`is-highlight`) y filtrado por `award` (3 elementos).
- Lab (`/lab/`): `noindex`, 11 proyectos privados.
- Idioma de reserva: contexto `fr-FR` renderiza en `en`.
- Debe imprimir `desktop OK` y `mobile OK`.
