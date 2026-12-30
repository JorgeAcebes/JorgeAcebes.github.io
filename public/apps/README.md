# Aplicaciones Independientes (`public/apps/`)

Cada herramienta vive en su propia carpeta autocontenida, sin dependencias compartidas con el resto del sitio Astro ni referencias entre aplicaciones. Puedes copiar, mover o editar cualquier carpeta sin afectar al resto.

## Estructura de cada aplicación

Cada carpeta contiene:
- `index.html`: interfaz, estilos y lógica propios de la aplicación.
- `datos.js`: contenido y valores por defecto editables separados de la lógica.
- `icon.svg`: icono de la aplicación.

## Herramientas incluidas

- [`headsup/`](headsup/index.html): Juego Heads Up por categorías con soporte táctil y de teclado. Edita las categorías y palabras en [`headsup/datos.js`](headsup/datos.js).
- [`led/`](led/index.html): Letrero LED a pantalla completa con animaciones y paleta configurable. Edita los valores por defecto y colores en [`led/datos.js`](led/datos.js).
- [`random/`](random/index.html): Utilidades de aleatoriedad (moneda, dado, equipos y orden aleatorio). Edita la configuración en [`random/datos.js`](random/datos.js).
- [`renfe/`](renfe/index.html): Accesos directos a horarios de Cercanías Renfe con reloj en vivo. Edita los trayectos por defecto en [`renfe/datos.js`](renfe/datos.js).

## Pruebas

Las mini-apps se sirven directamente desde `dist/apps/<nombre>/` tras ejecutar `npm run build`. La verificación general del sitio se realiza con:

```bash
python tests/verify_tally.py
```
