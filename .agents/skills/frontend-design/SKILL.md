---
name: frontend-design
description: "Adaptá interfaces o referencias de Stitch al diseño de CoderNeural para cambios visuales, componentes o nuevas pantallas."
---

# frontend-design · CoderNeural

## Referencia

- Ubicá la sección equivalente en index.html.
- Revisá clases compartidas en tailwind.css y estilos efectivos en el navegador.
- Identificá espaciados, ancho del contenido, contraste y jerarquía.
- Conservá los recursos oficiales de assets/ y sus proporciones.
- Si hay una referencia de Stitch, compará la captura con el HTML entregado.
- Separá la composición visual de los scripts de ejemplo.

## Construcción

- Reutilizá .nav-link, .card, .card-title y .card-text donde correspondan.
- Elegí .btn-primary para la acción clave y .btn-secondary para la alternativa.
- Respetá la escala de Inter, fondos oscuros y acentos rosas.
- Partí de una columna en móvil y ampliá la grilla según el espacio real.
- Permití que títulos largos y acciones se ajusten sin recortarse.
- Usá enlaces para destinos y botones para acciones.
- Asegurá foco visible y etiquetas accesibles en controles con iconos.
- Evitá importar el CDN, fuentes o configuración global de Stitch.
- Conservá el contenido legible aunque JavaScript falle.

## Movimiento y revisión

- Preferí cambios breves de opacidad o transformación.
- Revisá los observadores de .fade-in antes de agregar animaciones.
- Respetá prefers-reduced-motion y evitá ocultar contenido en ese modo.
- Verificá que el banner de cookies no tape acciones importantes.
- Compará los estados normal, hover, foco y pulsado.
- Probá la composición con textos reales en móvil y escritorio.
- Corregí diferencias de escala sin alterar secciones ajenas al pedido.

## Ejemplo de alcance

Si cambia una tarjeta de #trabajos, comprobá que las reglas compartidas de .card mantengan el diseño de #servicios. Limitá las diferencias al contenedor correspondiente.
