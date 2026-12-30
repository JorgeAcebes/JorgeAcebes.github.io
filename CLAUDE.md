# CLAUDE.md — Jorge

Guía para **Claude Code** y agentes de Anthropic. Este archivo y [AGENTS.md](AGENTS.md) son los únicos documentos de especificación técnica del repositorio.

Sitio de un solo archivo (`index.html`). Idioma de la interfaz y del contenido: **español**.
Responde y comenta el código en español salvo que se pida otra cosa.

## Principios del proyecto

- Un único archivo autocontenido: sin bundler, sin frameworks, sin imágenes externas
  (las del panel se generan por código en SVG salvo capturas locales en `proyectos/`). Solo Google Fonts por CDN, con tipografías de reserva.
- La interfaz es mínima a propósito: **no hay textos de ayuda ni títulos en pantalla**. No añadas
  rótulos, leyendas ni tooltips de uso. No se muestran **frecuencias ni modos (n, m)** en la interfaz.
- Rendimiento primero: el mapa y la arena corren a la vez. Cualquier cambio visual debe comprobarse
  contra el lag (ver "Presupuesto de rendimiento").
- No uses `localStorage`/`sessionStorage`; todo el estado vive en memoria.
- Soporte para **URL Deep-Linking**: el hash de la URL (`#id`) se actualiza al navegar y permite compartir orbes directos con restauración de zoom y foco exactos.

## Arquitectura (orden de secciones en el `<script>`)

1. **Utilidades**: `clamp`, `hs` (hash), `rng` (PRNG con semilla, para formas deterministas).
2. **`RAW`**: contenido (categorías → proyectos → elementos). Soporta orbes heterogéneos (hojas y ramas en el mismo nivel).
3. **Árbol orgánico**: `mkNode`, `placeKids` (reparto irregular en abanico + relajación anti-solape),
   `grow`, `orbit` (oscilación lenta de cada nodo en arco alrededor de su padre; más lenta cuanto más pequeño).
   Cada nodo guarda `x,y` vivos (órbita) y `bx,by` base. `Eroot` = extensión del primer nivel.
4. **Imágenes flotantes** del panel: composiciones SVG o capturas reales heredadas recursivamente de los descendientes terminales.
5. **Sonido** (Web Audio): un único dron con 4 osciladores; al cambiar de nodo la frecuencia
   **se desliza** (`setTargetAtTime`), nunca se reinicia. No hay campanadas. Tecla `M` alterna silencio.
6. **Aplicación (IIFE)**: geometría, placa de Chladni, control de sonido, panel/ruta, cámara,
   dibujo, entrada, `layout()` y bucle `frame()`.

### Placa de Chladni (arena)
- Campo `f(u,v)=cos(Aπu)cos(Bπv)−cos(Bπu)cos(Aπv)`; los granos descienden por un paso tipo Newton
  hacia `f=0` (líneas nodales). El campo se extiende por simetría, así que el dominio cubre toda la pantalla.
- Lienzo de la arena a resolución 1× (no DPR). Partículas máx. 6500. Un grano se redibuja en un solo trazo.
- El puntero (`inter`) aparta los granos en un radio corto (56 px escritorio / 38 móvil). **No** debe
  haber efecto global a distancia ni "pala" que arrastre arena por el camino.
- Reparto continuo durante transiciones dinámicas (`shake > 0.05`) y re-encaje con pasos Newton.
  En estado estacionario no aparecen granos de la nada.
- Modos propios `(n, m)` y frecuencias `freq` únicos para cada orbe.
- Panel: apertura y cierre mediante transición suave del centro `(C.x, C.y)` sin reiniciar el lienzo.

### Cámara y Navegación
- `cam={tx,ty,z}`. Zoom anclado a la bola objetivo (`pickDot`, objetivo fijo durante el gesto de rueda)
  con deriva suave hacia el centro. Tope de zoom por nodo (`cap`) para no entrar en espacio vacío.
- **Sin arrastre**: No hay desplazamiento por arrastre (pan/drag); la exploración es puramente por zoom y clics.
- `findFocus` decide el nivel activo con centrado suave al alejarse (`centerGlide`).
- **Doble clic**: Si se hace doble clic en un orbe (o doble toque), la cámara viaja hacia él y, si el panel lateral estaba cerrado (`.shut`), se abre automáticamente.

### Botones y Controles
- **Esquina inferior izquierda (`.ctl .btns`)**:
  1. `#bSnd`: Silenciar / Activar sonido.

- **Acciones en el panel (`#panel .acts`)**:
  1. `data-a="up"`: Subir nivel (icono de retorno / U-turn SVG, solo si tiene padre).
  2. `data-a="center"`: Centrar aquí (icono de retícula / diana SVG).
  3. Botones de enlaces externos y descarga de APKs.

### Dibujo
- Solo puntos con nombre (no hay yemas ni líneas entre nodos ni estelas de órbita).
- El lienzo del mapa se redibuja solo si cambia la clave (`netKey`): cámara, selección, hover,
  tamaño o cubo de tiempo de 60 ms (para la órbita lenta).

### Panel y Herencia de Fotos
- `#panel` lateral (escritorio) o inferior (≤760 px). Botón `#bPanel` lo cierra/abre con la clase
  `shut` en `<html>`; `layout(true)` recoloca sin reiniciar la arena.
- **Herencia fotográfica (`photosOf`)**: Si un orbe es intermedio o padre, recolecta recursivamente las capturas de pantalla de sus descendientes terminales (`proyectos/.../captura.png`), mostrándolas en las 4 tarjetas flotantes del panel.

## Roles y Especializaciones

- **`arbol-camara`**: Dominio de `mkNode`, `placeKids`, `orbit`, `zoomAt`, `pickDot`, `findFocus`, deep linking (`updateHash`, `findNodeByHash`). Usa siempre `n.R()`, nunca `Math.random()`.
- **`arena-chladni`**: Dominio de `stepPlate`, `seedParticles`, `inter`. Máximo 6.500 partículas, 16 pasos de Newton en granos recolocados, radio de puntero corto.
- **`audio`**: Dominio de `ensureAC`, `startDrone`, `stopDrone`, `setSound`. Un único dron, glissando suave con `setTargetAtTime`, tecla `M`.
- **`qa-visual`**: Ejecutar `python tests/smoke.py` y `python tests/verify_features.py`. Comprobar escritorio (1280×800) y móvil (390×844), sin textos de ayuda y cero errores de consola.
- **`organizador-proyectos`**: Ingesta y clasificación de proyectos en `proyectos/` mediante `python organize_project.py`, generación de capturas con `python capture_projects.py` y sincronización con `python sync_content.py`. Soporta fotos reales, `.apk` y enlaces externos. **Regla estricta**: Nunca inventar subcategorías; si un proyecto no tiene subcarpetas reales, es el orbe terminal.

## Presupuesto de rendimiento

- Nada de `backdrop-filter` sobre el lienzo animado.
- No añadir trabajo por fotograma en el mapa si no cambia la clave de redibujo.
- Mantener la arena ≤ 6500 partículas; no subir a DPR 2.

## Cómo comprobar (obligatorio antes de dar algo por hecho)

```bash
python tests/smoke.py
python tests/verify_features.py
```
Revisa además capturas en escritorio (1280×800) y móvil (390×844): proyectos visibles al entrar en una
categoría, sin errores de consola, sonido que alterna con `M`.


### F. Aplicaciones y Herramientas Aisladas (pps/)
- Cada herramienta vive en su propia subcarpeta independiente (pps/<herramienta>/index.html):
  - pps/headsup/index.html: Heads Up (controles táctiles swipe/botones en pantalla y teclado flechas arriba/abajo).
  - pps/bingo/index.html: Bingo para conocerse (editor de frases, PDF con jsPDF y modo interactivo en pantalla).
  - pps/random/index.html: Aleatoriedad (dados, monedas, generador de equipos y orden).
  - pps/alfabetos/index.html: Generador de alfabetos (glifos cifrados y exportación a PDF).
  - pps/renfe/index.html: Cercanías Renfe (horarios en tiempo real y reloj dinámico).
  - pps/diccionario/index.html: Diccionario personal (búsqueda instantánea y tarjetas de definición).
  - pps/led/index.html: Letrero LED (pantalla completa, animaciones y selector de color).
  - pps/qr/index.html: QR de contacto (generador de vCard y descarga PNG).
- **Aislamiento estricto**: Cada app es autónoma. No existe ninguna cabecera ni llamada a showView('home') de la web antigua.
- **Pruebas de aplicaciones**: Ejecutar python tests/test_isolated_apps.py para verificar funcionamiento en escritorio y móvil.

## Trampas conocidas

- Cambiar `canvas.width` borra el lienzo: por eso `layout(true)` no lo toca.
- `#crumbs` debe ser `width:max-content` o captura la rueda en todo el ancho superior.
- El punto central de un nodo está limitado en píxeles (`dotR`); si crece con el zoom tapa a sus hijos.
- Aleatoriedad del árbol: usa siempre `n.R()` (semilla por nodo) para que el mapa sea reproducible.
