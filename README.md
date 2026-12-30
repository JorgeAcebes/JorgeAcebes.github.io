# Resonancias

Sitio personal con forma de **placa de Chladni**: un mapa fractal de categorías, proyectos y elementos
flota sobre arena virtual que dibuja las líneas nodales de un modo de vibración. Un solo archivo,
sin dependencias de build.

## Uso

Abre `index.html` en el navegador (o sírvelo con cualquier servidor estático:
`python -m http.server`). Las fuentes se cargan de Google Fonts; sin conexión se usan las de reserva.

## Controles

| Acción | Efecto |
|---|---|
| Rueda / pellizco | Zoom hacia la bola bajo el cursor (se centra sola) |
| Arrastrar | Mover el mapa |
| Clic / toque en una bola | Seleccionar (muestra su ficha en el panel) |
| Doble clic / doble toque | Entrar en la rama |
| Pasar el cursor por la arena | La arena se aparta y vuelve a formar las líneas |
| Botón del altavoz | Activar / silenciar sonido |
| Tecla `M` | Alternar sonido (sin indicación en pantalla) |
| Flecha del panel | Cerrar / abrir el panel lateral (en móvil, el de abajo) |

## Estructura del Repositorio

```text
index.html                     # toda la aplicación (HTML + CSS + JS)
AGENTS.md                      # especificación universal para todos los agentes de IA
CLAUDE.md                      # guía adaptada para Claude Code (Anthropic)
tests/smoke.py                 # prueba de humo con Playwright
```

## Compatibilidad con Agentes de Inteligencia Artificial

Toda la documentación técnica y reglas operativas están centralizadas en **dos archivos únicos**:

- **[AGENTS.md](AGENTS.md)**: El estándar abierto y universal para cualquier agente de IA (Cursor, Copilot, Windsurf, Roo Code, Cline, Gemini/Antigravity, OpenAI Codex, Devin, etc.). Define la filosofía, arquitectura de código, límites de rendimiento, física de Chladni y recetas operativas.
- **[CLAUDE.md](CLAUDE.md)**: Guía especializada para el flujo de trabajo de Claude Code (Anthropic).

Cualquier cambio relevante en el proyecto se mantiene sincronizado en ambos archivos para evitar desfase documental.

## Verificación de Cambios

Tras cualquier cambio, ejecuta siempre la prueba de humo automatizada:

```bash
python tests/smoke.py
```

Debe imprimir `escritorio OK` y `móvil OK` con 0 errores de consola.

## Editar el Contenido

Todo el contenido está en la constante `RAW` al principio del `<script>` en `index.html`:
categorías (`cats`), proyectos (`projs`) y elementos (`items`, separados por `|`).
Cada categoría define `hue` (color) y `styles` (familia de las imágenes flotantes del panel).
Consultar las recetas en [AGENTS.md](AGENTS.md#5-recetas-rápidas-de-modificación).
