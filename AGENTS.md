# Guía Universal para Agentes de IA — Jorge

Este documento (`AGENTS.md`) es la **especificación central y universal** para cualquier Agente de Inteligencia Artificial que trabaje en este repositorio (Claude, Cursor, Copilot, Windsurf, Roo Code, Cline, Gemini/Antigravity, OpenAI Codex, Devin, etc.). Junto con `CLAUDE.md` (diseñado específicamente para el CLI de Claude Code), constituye la única fuente de verdad documental del proyecto.

El idioma del proyecto, de la interfaz y del contenido es **español**. Responde y documenta los cambios siempre en español salvo petición expresa en contrario.

---

## 1. Filosofía y Reglas Innegociables

- **Archivo único y autocontenido (`index.html`)**:
  - Toda la aplicación (HTML, CSS y JavaScript) vive en `index.html`.
  - **Sin bundlers, sin frameworks, sin dependencias de compilación ni npm**.
  - Sin imágenes externas (las imágenes del panel se generan proceduralmente en código SVG o provienen de capturas locales en `proyectos/`).
  - Solo Google Fonts vía CDN, con tipografías de reserva del sistema.
- **Minimalismo visual estricto**:
  - **No hay textos de ayuda, leyendas, tooltips ni títulos en pantalla**.
  - **No se muestran frecuencias en Hertz (Hz) ni modos de Chladni (n, m)** en la interfaz de usuario.
  - La navegación es descubrible y puramente sensorial.
- **Rendimiento ante todo**:
  - El árbol fractal y la física de la arena corren simultáneamente en el hilo principal.
  - Máximo **6.500 partículas** en la placa de Chladni.
  - Lienzo de arena a resolución **1×** (nunca DPR 2).
  - Cero `backdrop-filter` sobre los lienzos animados.
  - Cero trabajo innecesario por fotograma en el mapa si la clave `netKey` no ha cambiado.
- **Estado efímero en memoria y Deep-Linking**:
  - **No utilizar `localStorage` ni `sessionStorage`**. Todo el estado vive en memoria durante la sesión.
  - El hash de la URL (`#id`) se sincroniza en tiempo real al navegar para permitir enlaces directos y compartición de cualquier orbe.

---

## 2. Mapa de Arquitectura (`index.html`)

El código JavaScript en el bloque `<script>` sigue este orden estricto de secciones:

1. **Utilidades matemáticas y PRNG**:
   - `clamp(v, min, max)`: limitación de rango numérico.
   - `hs(str)`: hash numérico determinista para cadenas.
   - `rng(seed)`: generador pseudoaleatorio determinista para formas reproducibles.
2. **Contenido (`RAW`)**:
   - Estructura de categorías (`cats`), proyectos (`projs`) y elementos (`items`, separados por `|`).
   - Soporta orbes heterogéneos: orbes terminales (hojas) y orbes ramificados conviven en el mismo nivel.
   - Define tonos cromáticos (`hue`) y familias visuales SVG (`styles`).
3. **Árbol orgánico y disposición**:
   - `mkNode`: creación de nodos con semilla propia `n.R()`.
   - `placeKids`: distribución angular en abanico con relajación anti-solape.
   - `grow`, `orbit`: oscilación suave en arco de cada nodo alrededor de su padre (velocidad proporcional a `sqrt(S)`).
   - Cada nodo mantiene posición viva `(x, y)` y base `(bx, by)`.
4. **Imágenes flotantes del panel y herencia recursiva**:
   - `photosOf(n)`: si el nodo tiene fotos directas, las utiliza; si es un nodo padre/intermedio, recolecta recursivamente capturas de sus orbes inferiores (`proyectos/.../captura.png`); en ausencia de fotos, genera SVG procedurales (`plate`, `sky`, `ridge`, `wave`, `plot`, `bokeh`).
5. **Motor de Sonido (Web Audio API)**:
   - Dron único polifónico con 4 osciladores.
   - **Glissando continuo**: al cambiar de nodo la frecuencia se desliza (`setTargetAtTime`), sin campanadas ni reinicios bruscos.
   - Respeto a las políticas de autoplay de navegadores (arranque tras primera interacción).
   - Tecla `M`: conmuta silencio sin alterar la interfaz visual.
6. **Núcleo de la Aplicación (IIFE)**:
   - **Placa de Chladni**: `stepPlate`, `seedParticles`. Ecuación:
     $$f(u,v) = \cos(A\pi u)\cos(B\pi v) - \cos(B\pi u)\cos(A\pi v)$$
     Descenso Newton hacia líneas nodales ($f=0$).
   - **Puntero e interacción**: radio de acción corto (56 px escritorio / 38 px móvil). Sin arrastre masivo ni efectos globales.
   - **Cámara (`cam={tx,ty,z}`)**: zoom anclado al nodo objetivo (`pickDot`), histéresis de foco en `findFocus`, amortiguación y retorno suave al centro (`constrain`).
   - **Doble clic**: abrir orbe y desplegar panel si estaba cerrado (`openPanelIfShut`).
   - **Dibujo**: renderizado condicional por clave de cambio (`netKey`). Solo puntos con texto; sin líneas entre nodos ni estelas.
   - **Botones**:
     - `.ctl .btns`: `#bSnd` (icono sonido / silenciar).
     - `#panel .acts`: botón subir nivel primero (icono retorno U-turn), botón centrar segundo (icono retícula), seguidos de enlaces y APKs.
   - **Deep Linking**: `updateHash` y `findNodeByHash` para compartir y cargar cualquier orbe mediante hash en la URL.

---

## 3. Subdominios Técnicos y Especializaciones

Cuando un agente trabaje en un área concreta, debe respetar estas directrices:

### A. Árbol y Cámara (`arbol-camara`)
- **Dominio**: `mkNode`, `placeKids`, `orbit`, `zoomAt`, `pickDot`, `findFocus`, `constrain`, `drift`, `flyTo`, `updateHash`, `findNodeByHash`.
- **Regla de oro**: Siempre usar `n.R()` (semilla del nodo), nunca `Math.random()` en la geometría o distribución.
- Sin funcionalidad de arrastre (drag/pan).
- Doble clic abre el orbe y abre el panel si estaba cerrado (`openPanelIfShut`).

### B. Placa de Chladni y Arena (`arena-chladni`)
- **Dominio**: `stepPlate`, `seedParticles`, mapa `inter`.
- **Regla de oro**: Todo grano recolocado se encaja mediante iteraciones de Newton en una línea nodal **antes** de renderizarse para evitar ruido visible.
- Límite estricto de 6.500 partículas, un solo `fill()` o trazo por fotograma en lienzo a escala 1×.
- En reposo no hay generación espontánea de granos. Difusión activa continua solo durante `shake > 0.05` o cambios de dimensiones.

### C. Sonido Web Audio (`audio`)
- **Dominio**: `ensureAC`, `startDrone`, `stopDrone`, `setSound`, listener de `keydown`.
- **Regla de oro**: Un solo dron continuo. Al cambiar de nodo, transición suave de frecuencias con `setTargetAtTime`.
- Modos `(n, m)` y frecuencias `freq` únicos para cada orbe. Atajo `M` conmuta el silencio.

### D. Control de Calidad y Pruebas (`qa-visual`)
- Ejecución de las pruebas automatizadas:
  ```bash
  python tests/smoke.py
  python tests/verify_features.py
  ```
- Comprobar que imprime `escritorio OK`, `móvil OK` y todas las pruebas de características pasan con 0 errores de consola.

### E. Ingesta y Clasificación de Contenido (`organizador-proyectos`)
- **Dominio**: Carpeta `proyectos/`, script `sync_content.py`, script `capture_projects.py` y script `organize_project.py`.
- **Regla innegociable de fidelidad de contenido**:
  - **NUNCA inventar subcategorías, sub-orbes ni elementos ficticios**.
  - Si un proyecto no contiene subcarpetas reales en su interior, **es el último eslabón (orbe terminal hoja)**.
- **Herencia de fotos**: los nodos no terminales heredan las fotos de sus descendientes terminales (`photosOf`).
- **Capturas automáticas**: `python capture_projects.py` genera capturas reales mediante Playwright para proyectos sin fotos.

---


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

## 4. Trampas Conocidas (Known Pitfalls)

1. **Reinicio involuntario del Canvas**: Cambiar `canvas.width` o `canvas.height` vacía el búfer de dibujo. Por eso `layout(true)` preserva las dimensiones del lienzo de la arena.
2. **Captura de eventos en `#crumbs`**: `#crumbs` debe tener siempre `width: max-content` para no interceptar el scroll ni los eventos de rueda en toda la franja superior.
3. **Escala de `dotR`**: Si el punto central escala sin cota durante el zoom, oculta a sus propios nodos hijos.
4. **Semillas y determinismo**: Cualquier número aleatorio en la disposición del mapa debe derivar de `n.R()` para garantizar que el mapa sea reproducible.
5. **Inicialización y Hash**: Ejecutar `layout()` antes de aplicar el foco de un hash inicial para que `Dm`, `z0`, `zmin` y `zmax` estén calculados y no sobreescriban `cam.z`.
