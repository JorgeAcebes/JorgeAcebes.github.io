# Estructura de Proyectos — Resonancias

Puedes organizar tus proyectos directamente en carpetas anidadas:

```text
proyectos/
├── info.md                     <- Texto de presentación del centro (raíz)
├── foto1.jpg                   <- Fotos flotantes del centro (opcional)
│
├── Mi Categoría 1/             <- Orbe de nivel 1
│   ├── info.md                 <- Descripción de la categoría
│   ├── portada.png             <- Fotos flotantes de la categoría
│   │
│   └── Mi Proyecto A/          <- Orbe de nivel 2 (o terminal)
│       ├── info.md             <- Descripción del proyecto y enlaces [Web](https://...)
│       ├── captura1.png        <- Fotos del proyecto
│       ├── captura2.png
│       ├── app-v1.apk          <- Si hay archivo .apk, se crea botón "Descargar APK"
│       └── links.txt           <- Opcional: Nombre|URL
```

### Reglas simples:
1. **Nombre de la carpeta**: Se convierte en el nombre del orbe.
2. **`info.md`**: El texto descriptivo que aparecerá en el panel lateral. Si escribes enlaces en formato `[Mi Enlace](https://...)`, aparecerán como botones de acceso directo.
3. **Imágenes (`.png`, `.jpg`, `.webp`, `.svg`)**: Serán las imágenes flotantes de ese orbe. Si una carpeta no tiene fotos, se generan proceduralmente según el tema.
4. **Archivos `.apk`**: Cualquier `.apk` genera automáticamente un botón de descarga directa en el panel.
5. **Subcarpetas**: Son los sub-orbes del nivel siguiente.
