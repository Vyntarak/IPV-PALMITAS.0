# IPV-PALMITAS.0

## Instalación como app PWA en Cloudflare Pages

La aplicación incluye un botón **Instalar app**, un icono, un manifiesto y soporte básico sin conexión. La integración se añade automáticamente a la página mediante `functions/_middleware.js`, así que no hace falta editar `index.html`.

Para desplegarla en Cloudflare Pages desde este repositorio:

1. Conecta el repositorio `Vyntarak/IPV-PALMITAS.0` a Cloudflare Pages.
2. Como es una página HTML estática, deja vacío el comando de compilación y configura el directorio de salida como `/` (la raíz del repositorio).
3. Despliega el sitio con HTTPS. Pages ejecutará el middleware para insertar el manifiesto y el botón; `_routes.json` limita su ejecución a la página principal.

Cuando esté publicado, abre la URL HTTPS:
- **Android / Chrome:** pulsa **Instalar app**. Si no aparece el cuadro de instalación, usa el menú del navegador y elige **Instalar aplicación** o **Añadir a pantalla de inicio**.
- **iPhone / iPad:** en Safari, pulsa **Compartir** → **Añadir a pantalla de inicio**.
- **Escritorio:** usa el icono de instalación de la barra de direcciones o el menú del navegador.

La instalación depende de las opciones que ofrezca cada navegador. El botón muestra instrucciones alternativas cuando el navegador no permite abrir directamente el diálogo de instalación. El service worker ofrece una copia básica de la aplicación para uso sin conexión.
