# Recursos de Proyectos (`public/proyectos/`)

Esta carpeta almacena los archivos estáticos enlazados o descargables desde el sitio (documentación `info.md`, capturas, PDFs, instaladores y otros recursos), organizados por categoría y proyecto.

```text
public/proyectos/
├── info.md
├── Física e IA/
│   ├── Datarium/
│   ├── Formularios/
│   └── Science Byte/
├── Juegos y ocio/
│   ├── Heads Up/
│   ├── No te pases de la raya/
│   └── Random/
├── Miscelánea/
│   ├── 196 Países/
│   ├── Calendar Creator/
│   ├── CameraBlock/
│   ├── CameraDuo/
│   └── Cercanías Renfe/
└── Sobre mí/
```

El catálogo público y privado que se muestra en la web se define en [`src/data/site.ts`](../../src/data/site.ts). Al añadir o mover archivos aquí, recuerda actualizar el `href` correspondiente en `PROJECTS`.
