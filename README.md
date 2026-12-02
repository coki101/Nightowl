# Nightowl AI

Landing informativa independiente en español. HTML, CSS y JavaScript, sin dependencias de ejecución, cuentas de usuario ni conexión de billetera.

## Vista previa local

Desde la raíz, ejecuta `python -m http.server 8787 --bind 127.0.0.1 --directory public` y abre http://127.0.0.1:8787. Usa un servidor HTTP para que el navegador pueda leer la configuración. Para revisar la sintaxis de JavaScript, ejecuta `node --check public/main.js`.

## Configuración

Edita `public/config.json`. Los valores son públicos.

- `token.ticker` y `token.network` muestran el símbolo y la red. OWL y Solana proceden del Token Center.
- `token.contract` muestra la dirección completa y habilita su copia. Déjalo vacío hasta verificar el dato con la fuente oficial o el emisor.
- `token.buyUrl` debe ser un enlace HTTPS verificado. Buy-in enlaza a la sección Token mientras falte la configuración. Con dirección, red, símbolo y URL configurados, dirige al destino de compra.
- `socials` admite objetos con `label` y `url` HTTPS. Por ejemplo, usa el nombre de la red como etiqueta y su perfil verificado como URL.
- Launch App abre https://app.nightowl.com/owl-ai1-.

## Render

1. Sube el contenido completo del proyecto a un repositorio Git conectado a tu cuenta de Render.
2. En Render, crea un Blueprint y selecciona el repositorio. La definición `render.yaml` configura un Static Site y publica `public`.
3. También puedes crear un Static Site manualmente con Build Command `node --check public/main.js` y Publish Directory `public`.
4. Visita la URL que te asigna Render. Para actualizar la configuración, guarda los cambios en el repositorio y ejecuta un nuevo despliegue.

## Fuentes y gráficos

Consultadas el 2 de diciembre de 2026.

- Aplicación y captura adjunta. Referencia para la estética y los modos Chat, Hatch y Build.
- https://nightowl.com/landing/ — Smart Routing, agentes en beta, construcción de apps y Parliament.
- https://nightowl.com/token-center — ticker OWL, red Solana y uso previsto para servicios de IA. La dirección del token queda vacía hasta disponer de una fuente verificable.
- https://render.com/docs/blueprint-spec — definición del sitio estático.

Los gráficos 3D son originales para esta landing. El logo del búho también se utiliza como favicon.

Las variantes -4k.webp se exportaron a 3840 × 2160 mediante reescalado de originales de 1672 × 941. La web utiliza variantes WebP optimizadas.

## Nightowl Premium — imágenes generadas

La interfaz admite seis recursos WebP con transparencia en `public/assets/`: premium-hero.webp, premium-chat.webp, premium-hatch.webp, premium-build.webp, premium-token.webp y premium-parliament.webp. Copia el paquete de imágenes en la raíz del repositorio. La web los detecta y usa automáticamente; mientras falten, conserva las imágenes anteriores de portada y token y oculta los gráficos opcionales. No cambia la configuración de Render, token o redes sociales. Los recursos se optimizaron a resolución original (1254 × 1254 o 1536 × 1024); no son 4K nativo.
