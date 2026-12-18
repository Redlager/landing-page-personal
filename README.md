# CoderNeural

Sitio estático de [CoderNeural](https://coderneural.com.ar/) en Posadas, Misiones, Argentina. Usa HTML, Tailwind CSS, Inter, Font Awesome y JavaScript. El destino de publicación es GitHub Pages con Cloudflare.

## Desarrollo

Con Node.js y npm instalados, ejecutá desde la raíz del proyecto.

```sh
npm ci
npm run build
npm test
python -m http.server 8000 --bind 127.0.0.1
```

Abrí http://127.0.0.1:8000/ y probá también las rutas profundas. El servidor simple de Python muestra su propia página de error. Para revisar el diseño abrí `/404.html`. El estado HTTP debe comprobarse en una URL inexistente del hosting.

Editá las fuentes en `_site-src/`. El generador combina `home.html`, `privacy.html`, los componentes compartidos y `content.js`. Escribe los HTML públicos, la página de error y el sitemap. Tailwind compila `tailwind.css` como `style.css`. Conservá las salidas en la raíz y en los directorios de cada ruta para que Pages pueda servirlas sin ejecutar Node. Si eliminás o renombrás una ruta, revisá también el HTML anterior porque el generador no borra archivos.

## Agregar un proyecto

1. Agregá una entrada en `projects` de `_site-src/content.js` siguiendo la estructura existente. Usá un `slug` único en minúsculas con guiones, nombre, categoría, resumen de tarjeta, tecnologías y datos comprobables del caso. Evitá información privada.
2. Guardá una imagen optimizada de 1200 × 630 en `assets/`. Indicá el nombre de archivo en `image` y una descripción en `alt`. Se usa en la tarjeta, la ficha y las vistas sociales.
3. Escribí `h1`, `title` y `description` propios. Definí `action` y `external` para una visita externa. Omití ambos si no hay enlace. Una acción sin URL usa el WhatsApp de CoderNeural.
4. En `services` incluí los identificadores de los servicios relacionados. Los enlaces recíprocos, la URL canónica, las migas de pan y los datos de CreativeWork se generan desde la ficha.
5. Ejecutá `npm run build` y `npm test`. Revisá la tarjeta, la ficha y su entrada automática en `sitemap.xml`. Probá las imágenes y el destino externo en navegador.

## SEO y publicación

- Seguí la [guía de Cloudflare](CLOUDFLARE_SETUP.md) para redirecciones y controles de HTTPS. El sitio tiene una sola URL por página con barra final salvo el archivo de privacidad. Se excluye la 404 del sitemap. Se mantienen las reglas de bots en `robots.txt`.
- Después de publicar, verificá la propiedad de dominio en [Search Console](https://search.google.com/search-console/), enviá `https://coderneural.com.ar/sitemap.xml` e inspeccioná la portada y una URL de cada tipo. Revisá la canónica elegida y solicitá indexación de las páginas prioritarias. Controlá páginas excluidas, errores de rastreo y métricas web cuando haya datos.
- Solo para una migración real y con ambas propiedades verificadas, evaluá el cambio de dirección desde la propiedad anterior después de validar los 301.

## Contacto

[CoderNeural](mailto:contacto@coderneural.com.ar) · [LinkedIn de Renzo G. Fedeli](https://linkedin.com/in/renzo-g-fedeli)
