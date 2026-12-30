# Aplicaciones Independientes (`apps/`)

Cada herramienta vive en su propia carpeta autocontenida, sin dependencias compartidas ni referencias entre aplicaciones. Puedes copiar, mover o editar cualquier carpeta sin afectar al resto.

## Estructura de cada aplicación

Cada carpeta contiene:
- `index.html`: interfaz, estilos y lógica propios de la aplicación.
- `datos.js`: contenido y valores por defecto editables (palabras, frases, categorías, rutas, símbolos, etc.) separados de la lógica para facilitar su modificación.

## Herramientas incluidas

- [`apps/alfabetos/`](alfabetos/index.html): Generador de alfabetos cifrados, traductor y exportación a PDF (`jsPDF`). Edita los glifos en [`alfabetos/datos.js`](alfabetos/datos.js).
- [`apps/bingo/`](bingo/index.html): Bingo para conocerse con cartones en pantalla y exportación a PDF. Edita las frases en [`bingo/datos.js`](bingo/datos.js).
- [`apps/diccionario/`](diccionario/index.html): Diccionario personal con búsqueda instantánea. Edita las palabras y definiciones en [`diccionario/datos.js`](diccionario/datos.js).
- [`apps/headsup/`](headsup/index.html): Juego Heads Up por categorías con soporte táctil y de teclado. Edita las categorías y palabras en [`headsup/datos.js`](headsup/datos.js).
- [`apps/led/`](led/index.html): Letrero LED a pantalla completa con animaciones y paleta configurable. Edita los valores por defecto y colores en [`led/datos.js`](led/datos.js).
- [`apps/qr/`](qr/index.html): Generador de códigos QR vCard (`QRious`) con descarga PNG y fondos de pantalla para móvil y tablet. Edita los valores por defecto en [`qr/datos.js`](qr/datos.js).
- [`apps/random/`](random/index.html): Utilidades de aleatoriedad (moneda, dado, equipos y orden aleatorio). Edita la configuración en [`random/datos.js`](random/datos.js).
- [`apps/renfe/`](renfe/index.html): Accesos directos a horarios de Cercanías Renfe con reloj en vivo. Edita los trayectos por defecto en [`renfe/datos.js`](renfe/datos.js).

## Pruebas

```bash
python tests/test_isolated_apps.py
```
