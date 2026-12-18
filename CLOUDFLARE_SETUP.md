# Dominio y redirecciones de CoderNeural

La URL pública es `https://coderneural.com.ar/`. Estos pasos son manuales. El build solo escribe archivos locales.

## Antes de activar las reglas

- Confirmá en GitHub Pages el dominio personalizado `coderneural.com.ar`, la publicación desde la raíz que contiene `CNAME` y la disponibilidad de HTTPS. Verificá el certificado del origen antes de usar Full (strict) en Cloudflare.
- Comprobá que cada hostname de entrada tenga DNS con proxy de Cloudflare y certificado válido en el borde. Revisá redirecciones anteriores para evitar conflictos y bucles.
- En [Single Redirects](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/settings/) creá reglas con filtro personalizado, destino dinámico y código 301. Activá **Preserve query string** en cada regla. Probá primero con 302 si necesitás evitar la caché permanente durante la verificación.

Usá el mismo destino dinámico en todas las reglas.

```text
concat("https://coderneural.com.ar", http.request.uri.path)
```

## 1. Quitar www

En la zona `coderneural.com.ar`, aplicá el filtro `http.host eq "www.coderneural.com.ar"`. Cubre HTTP y HTTPS directamente.

## 2. Forzar HTTPS

En la misma zona, aplicá `(http.host eq "coderneural.com.ar" and not ssl)`. Dejá fuera las solicitudes HTTPS al dominio principal. Evitá duplicar esta regla con otra política que fuerce HTTPS antes de quitar www.

## 3. Migrar el dominio anterior solo si se controla

Solo con titularidad, DNS y certificados confirmados, en la zona anterior aplicá `http.host in {"coderneural.com" "www.coderneural.com"}`. Si no se controla, omití esta regla y cualquier solicitud de cambio de dirección.

## Verificación después de publicar

```powershell
curl.exe -IL "http://www.coderneural.com.ar/proyectos/sv-abogadas/?utm_source=prueba&ref=1"
curl.exe -IL "http://coderneural.com.ar/servicios/?ref=1"
curl.exe -I "https://coderneural.com.ar/ruta-inexistente/"
```

Esperá una redirección al mismo camino con ambos parámetros cuando corresponda y un 200 final en páginas existentes. Una ruta inexistente debe devolver 404 con el contenido de [404.html de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site). Evitá redirigir errores a la portada. Revisá la caché de Cloudflare si se sirve una versión vieja.
