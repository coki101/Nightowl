# Nightowl AI — Editorial v3
Landing independiente en español. HTML/CSS/JS sin dependencias externas ni conexión de wallet.

## Ejecutar localmente
`python -m http.server 8787 --bind 127.0.0.1 --directory public`

Abre http://127.0.0.1:8787. Comprueba JS con `node --check public/main.js`.

## Configuración
Edita `public/config.json`. Se conserva la configuración existente. `token.contract` se muestra completo cuando tiene formato válido de mint Solana; la comprobación sintáctica no demuestra su autenticidad. Verifica el CA y `token.buyUrl` con el emisor. Sin ambos configurados, Buy-in dirige al Token Center oficial. `socials` admite objetos con `label` y `url` HTTPS.

## Render
Sin cambios en `render.yaml`. Static Site: Build Command `node --check public/main.js`; Publish Directory `public`.

## Diseño
Seis imágenes WebP originales generadas anteriormente y ya presentes en `public/assets`, utilizadas directamente sin cargadores de reserva. Resolución original 1254 × 1254 o 1536 × 1024, no 4K nativo. Hero con animación flotante, secciones editoriales visibles, responsive, FAQ nativo y CA completo. Respeta preferencias de movimiento reducido.

Fuentes de contenido: https://nightowl.com/landing/ y https://nightowl.com/token-center. Launch App: https://app.nightowl.com/owl-ai1-. No se afirma afiliación oficial ni se garantiza disponibilidad de funciones futuras.
