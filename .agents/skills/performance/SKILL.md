---
name: performance
description: "Medí y optimizá rendimiento y Core Web Vitals de CoderNeural ante carga lenta, saltos de diseño o recursos pesados."
---

# performance · CoderNeural

## Línea de base

- Elegí una URL y una interacción reproducible.
- Registrá viewport, caché, red, dispositivo y herramienta.
- Separá tiempo del HTML, descarga de recursos y trabajo de JavaScript.
- Identificá el elemento LCP y qué retrasa su aparición.
- Ubicá los elementos que cambian de posición y contribuyen al CLS.
- Investigá tareas largas al interactuar con menú y controles.
- Distinguí mediciones de laboratorio de datos de campo de INP.

## Intervención

- Optimizá primero el recurso que explica el cuello de botella.
- Asigná dimensiones o aspect-ratio a imágenes y contenedores.
- Compará peso y calidad antes de sustituir recursos por WebP o AVIF.
- Usá srcset y sizes cuando una imagen tenga varias resoluciones.
- Aplicá lazy loading a imágenes fuera de pantalla.
- Evitá diferir la imagen LCP o precargar recursos sin evidencia.
- Revisá qué variantes de Inter se usan realmente.
- Medí el coste de cargar Tailwind por CDN junto al CSS local.
- Antes de retirar el CDN, verificá clases dinámicas y cobertura de todas las rutas.
- Revisá observadores repetidos y scripts de terceros en script.js.

## Comparación

- Repetí las mismas mediciones con la misma configuración.
- Compará medianas de varias ejecuciones cuando sea posible.
- Comprobá el impacto visual y el comportamiento con caché fría.
- Separá bytes transferidos de tamaño descomprimido.
- Informá qué mejoró, qué empeoró y qué no pudo medirse.
- Evitá agregar librerías para resolver ajustes simples.

## Ejemplo de alcance

Si el elemento LCP es texto, revisá la carga de Inter y cuándo termina .fade-in antes de invertir tiempo en optimizar imágenes.
