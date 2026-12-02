# Nightowl AI · Portada

Portada de Nightowl AI en inglés con el búho animado, el visor 3D y la franja de cuatro indicadores. La animación respeta las preferencias de movimiento reducido del navegador.

## Ejecutar

Con Node.js 20 o posterior, ejecuta `npm start` y abre [localhost:5173](http://localhost:5173). El paquete incluye la versión de producción en `dist`.

Para editar la portada, usa `npm run dev`. Ejecuta `npm run check` después de los cambios para pasar las pruebas unitarias y volver a generar `dist`.

## Configuración

Después del mint, abre `backend/token.json` y pega la dirección pública del mint de Solana en `contractAddress`. Puedes añadir el enlace HTTPS de compra del mismo token en `buyUrl`. Guarda el archivo, reinicia `npm start` y recarga la portada. El mismo archivo sirve con `npm run dev`.

Mientras `contractAddress` esté vacío, la portada muestra «Contract not verified». Con una dirección en formato válido, aparece el CA completo y se habilita su copia en escritorio y móvil. El botón **Buy $OWL** requiere además el enlace de compra.

La URL de la aplicación y el ticker se editan en `src/config/project.config.js`.

## Render

El servicio usa `npm run build` para compilar y `npm start` para arrancar. La ruta de salud es `/health`.

Una vez desplegada esta versión, abre **Environment** en tu Web Service y crea `TOKEN_CA` con la dirección pública del mint. Para habilitar la compra, añade también `TOKEN_BUY_URL`. Selecciona **Save and deploy** y recarga la portada cuando finalice el despliegue. El servidor aplica estos valores al arrancar con la compilación existente. Al definir `TOKEN_CA`, el servidor usa el par de variables de Render y descarta el enlace de compra del archivo local.

## Prueba de navegador

Con el servidor arrancado, Python, Playwright y su navegador Chromium instalados, ejecuta `python tests/browser-cover.py`. Comprueba la portada y sus controles en cinco tamaños de pantalla.
