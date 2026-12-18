# CoderNeural

Consultoría de software e inteligencia artificial en Posadas, Misiones, Argentina.
El sitio presenta servicios y proyectos y facilita el contacto comercial.
El dominio oficial es https://coderneural.com.ar.

## Trabajo eficiente

- Respondé en español rioplatense, breve y directo. Ampliá solo si te lo piden.
- No repitas el pedido. Evitá explicaciones largas durante la implementación.
- Reutilizá el contexto y los resultados de comandos de esta sesión.
- Antes de editar, revisá `git status --short` y preservá los cambios locales.
- Consultá `git diff -- ruta` antes de releer archivos modificados.
- No releas archivos salvo que hayan cambiado o falte contexto.
- Usá `rg -n 'patrón' ruta` y leé solo los fragmentos pertinentes.
- No recorras node_modules, dist, build ni archivos generados.
- No abras todas las skills ni hagas auditorías completas para cambios simples.
- Mostrá el resumen y solo los errores relevantes. Evitá logs completos y documentación innecesaria.
- Resolvé decisiones técnicas rutinarias sin pedir confirmación.
- No delegues en otros agentes salvo pedido explícito.
- Si el código local alcanza, evitá consultas a internet.
- Hacé cambios pequeños y verificables. Ajustá las pruebas al impacto del cambio.
- Nunca sacrifiques seguridad, calidad ni validaciones necesarias para ahorrar tokens.

## Arquitectura e identidad

- HTML estático, Tailwind CSS, CSS propio y JavaScript del navegador. Conservá el stack sin introducir frameworks sin autorización.
- `index.html` contiene la portada. Anclas vigentes: #inicio, #sobre-mi, #servicios, #trabajos, #clientes, #stack y #contacto.
- `politica-de-privacidad.html` contiene el texto legal. `assets/` reúne logos e imágenes.
- `script.js` gestiona interacciones, animaciones, cookies y analíticas. Protegé los selectores y comprobá que existan en cada página.
- Seguí la indentación y las convenciones del archivo editado. Usá HTML semántico con contenido y enlaces presentes en el documento inicial.
- Preservá Inter, fondos oscuros, texto claro, acentos rosa y la identidad original salvo pedido expreso.
- Reutilizá las clases de tarjetas, navegación y botones. Evitá estilos duplicados.
- `tailwind.css` contiene las directivas y estilos fuente. La portada carga el CDN de Tailwind y `style.css`.
- `tailwind.config.js` actualmente solo escanea `./index.html`. Revisá content al agregar páginas.
- No inventes información comercial, clientes, resultados ni testimonios.

## SEO y hosting

- Usá títulos y descripciones únicos, canonical absoluta y enlaces internos rastreables.
- Mantené coherencia entre canonical, Open Graph, JSON-LD, `robots.txt` y `sitemap.xml`.
- Las referencias heredadas a coderneural.com en el HTML, robots y `CNAME` están pendientes de revisión. No las tomes como dominio oficial.
- `extras-md/` contiene guías locales de SEO y Cloudflare para GitHub Pages. Git ignora esa carpeta y puede faltar en otro clon.
- No cambies DNS ni configuración externa. No hagas deploy ni commits.

## Desarrollo y validación

- Desde la raíz, serví el sitio con `python -m http.server 8000 --bind 127.0.0.1`. Abrí http://127.0.0.1:8000/.
- `npm run build:css` compila Tailwind y sobrescribe `style.css`. Antes de usarlo, verificá que los estilos actuales estén en la fuente.
- Para probar sin sobrescribir, usá `npx --no-install tailwindcss -i tailwind.css -o .style-cache/check.css --minify`.
- `npm test` es un marcador que falla. No existe una suite automática configurada.
- Según el cambio, verificá navegación, consola, enlaces, móvil y escritorio. Cerrá con `git diff --check` y `git status --short`.

## Skills locales

Abrí solo la guía necesaria para el paso actual. Si el pedido es puntual, alcanza con esta referencia y el código afectado.

| Ruta | Cuándo usarla |
| --- | --- |
| `.agents/skills/seo-technical/SKILL.md` | URLs, metadatos, rastreo e indexación |
| `.agents/skills/seo-local/SKILL.md` | Búsquedas geográficas y datos comerciales |
| `.agents/skills/project-page/SKILL.md` | Fichas de trabajos realizados |
| `.agents/skills/service-page/SKILL.md` | Servicios orientados a consultas |
| `.agents/skills/frontend-design/SKILL.md` | Diseño, componentes y referencias de Stitch |
| `.agents/skills/performance/SKILL.md` | Medición y optimización de carga e interacción |
| `.agents/skills/frontend-quality/SKILL.md` | Pruebas de interfaz y regresiones |
