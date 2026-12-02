# Nightowl AI · Portada

Portada de Nightowl AI en inglés con el búho animado, el visor 3D y la franja de cuatro indicadores. La animación respeta las preferencias de movimiento reducido del navegador.

## Ejecutar

Con Node.js 20 o posterior, ejecuta `npm start` y abre [localhost:5173](http://localhost:5173). El paquete incluye la versión de producción en `dist`.

Para editar la portada, usa `npm run dev`. Ejecuta `npm run check` después de los cambios para pasar las pruebas unitarias y volver a generar `dist`.

## Configuración

Edita `src/config/project.config.js` para cambiar la URL de la aplicación, el ticker, el contrato de Solana o el enlace de compra. El botón de compra se activa cuando se configura un mint válido y una URL HTTPS. El botón de copia utiliza la dirección completa.

## Render

El servicio usa `npm run build` para compilar y `npm start` para arrancar. La ruta de salud es `/health`.

## Prueba de navegador

Con el servidor arrancado, Python, Playwright y su navegador Chromium instalados, ejecuta `python tests/browser-cover.py`. Comprueba la portada y sus controles en cinco tamaños de pantalla.
