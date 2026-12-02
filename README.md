# Nightowl AI — Landing v2

Landing informativa independiente en español. HTML/CSS/JS, sin dependencias, sin conexión de wallet ni transacciones.

## Local

`python -m http.server 8787 --bind 127.0.0.1 --directory public`

Abre http://127.0.0.1:8787. Para comprobar JS: `node --check public/main.js`.

## Configuración

Edita `public/config.json`. El CA se muestra completo en el header y se puede copiar cuando contiene un mint Solana válido (base58 de 32 bytes). Esta comprobación es sintáctica, no demuestra que sea el token oficial. Deja `token.contract` y `token.buyUrl` vacíos hasta verificar ambos con el emisor. Buy-in $OWL enlaza por defecto al Token Center oficial; con CA válido y URL HTTPS configurada, enlaza a la URL de compra indicada. `socials` acepta objetos con `label` y `url` HTTPS.

## Render

Se conserva `render.yaml` y Static Site. Build Command: `node --check public/main.js`. Publish Directory: `public`.

## Recursos gráficos

Cinco ilustraciones SVG originales, con lienzo 3840 × 2160, geometría tridimensional proyectada y sombreado procedural. Son ilustraciones vectoriales escalables, no imágenes rasterizadas ni renders fotorealistas. Se conservó el favicon de la marca; se retiraron las cinco imágenes WebP anteriores. Los recursos están en `public/assets`.

## Fuentes

Consultadas el 2 de diciembre de 2026:
- https://nightowl.com/ — plataforma, modelos, agentes y características previstas.
- https://nightowl.com/landing/ — Chat, Hatch, Build y Parliament.
- https://nightowl.com/token-center — ticker, red, venta anunciada para el 8 de diciembre de 2026, entrega prevista para el 5 de enero de 2027 y condiciones.
- https://app.nightowl.com/owl-ai1- — enlace de Launch App proporcionado por el usuario; la vista directa no pudo verificarse.

No se ha confirmado un CA oficial. Las fechas y características futuras están sujetas a cambios. Esta landing no representa a Nightowl AI, Inc.
