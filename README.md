# IPV-PALMITAS.0

## Activar instalación como app PWA

La aplicación puede instalarse desde el navegador y ofrece una opción básica de uso sin conexión. Para activar el botón flotante **Instalar app** en `index.html`:

1. Dentro de `<head>`, añade:

   ```html
   <link rel="manifest" href="./manifest.webmanifest">
   <meta name="theme-color" content="#0f766e">
   ```

2. Antes de `</body>`, añade:

   ```html
   <script src="./pwa-install.js"></script>
   ```

3. Publica el sitio mediante HTTPS (por ejemplo, GitHub Pages). El botón llama al diálogo de instalación del navegador cuando está disponible; si el navegador no ofrece ese diálogo, muestra instrucciones para instalar desde su menú.

El icono de la aplicación está en `icon.svg`. El manifiesto y el service worker deben servirse desde el mismo origen que la página.
