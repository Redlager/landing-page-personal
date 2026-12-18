---
name: seo-technical
description: "Revisá o implementá metadata, rastreo e indexación de CoderNeural cuando cambien URLs, páginas o señales SEO."
---

# seo-technical · CoderNeural

## Identidad de la URL

- Determiná qué URL pública debe representar el contenido.
- Contrastá CNAME, canonical, og:url, JSON-LD, robots.txt y sitemap.xml.
- Buscá el dominio viejo con rg y evitá reemplazar el sufijo de .com.ar dos veces.
- Usá la misma convención de barra final que resuelve el hosting.
- Conservá la ruta actual de privacidad mientras exista.
- Si detectás variantes duplicadas, elegí una URL y enlazala internamente.

## Cabecera y datos estructurados

- Definí title y descripción propios a partir del H1 y del contenido.
- Indicá la canonical absoluta de la propia página indexable.
- Completá Open Graph y Twitter Cards con título, descripción e imagen pertinente.
- Verificá que la imagen exista y sea accesible mediante URL absoluta.
- Reutilizá identificadores estables de Organization y WebSite.
- Vinculá WebPage con Service o CreativeWork cuando corresponda.
- Usá BreadcrumbList solo si hay navegación equivalente visible.
- Validá cada bloque JSON-LD con JSON.parse y contrastá los datos visibles.

## Descubrimiento

- Enlazá cada página desde otra página mediante a con href real.
- Incluí en el sitemap solo destinos canónicos, públicos, indexables y exitosos.
- Omití lastmod cuando falte una fecha de cambio comprobable.
- Revisá las reglas de cada agente en robots.txt y el enlace al sitemap.
- Separá restricciones de rastreo de las directivas de indexación.
- Comprobá que errores y redirecciones queden fuera del sitemap.
- Registrá las redirecciones de infraestructura pendientes sin aplicarlas.

## Ejemplo de alcance

Si solo cambia la canonical de una página, compará esa URL con su entrada del sitemap, og:url y los identificadores JSON-LD. Evitá reescribir el contenido comercial.
