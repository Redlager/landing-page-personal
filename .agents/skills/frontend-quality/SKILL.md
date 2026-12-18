---
name: frontend-quality
description: "Validá cambios del frontend de CoderNeural mediante pruebas de navegación, accesibilidad, responsive, HTML y regresiones."
---

# frontend-quality · CoderNeural

## Preparación

- Delimitá rutas y componentes afectados por el diff.
- Identificá una página de control si cambió un estilo compartido.
- Serví la raíz del sitio localmente con HTTP.
- Abrí directamente las URLs profundas y recargá.
- Comprobá en la pestaña de red que carguen imágenes, CSS y scripts.
- Revisá errores de consola y distinguí bloqueos de terceros.

## Uso real

- Para cambios de layout, probá 390, 768 y 1440 px.
- Revisá desbordes horizontales, recortes y enlaces superpuestos.
- Recorré los controles con Tab y Shift+Tab.
- Activá enlaces y botones con el teclado según corresponda.
- Comprobá foco visible, contraste, etiquetas y texto alternativo.
- Probá navegación entre páginas, anclas, volver y recargar.
- Verificá los enlaces externos y de contacto sin enviar mensajes.
- Comprobá que el aviso de cookies permita continuar.
- Probá movimiento reducido cuando haya transiciones o elementos animados.

## HTML y salida

- Verificá lang, título, H1, jerarquía de encabezados e IDs únicos.
- Buscá destinos inexistentes, anclas rotas y rutas relativas incorrectas.
- Confirmá canonical, descripción y enlaces visibles en el HTML inicial.
- Compará capturas antes y después si cambió un componente compartido.
- Ejecutá git diff --check y revisá los archivos nuevos por separado.
- Informá el síntoma reproducible y la ruta de cada fallo.
- Diferenciá las comprobaciones realizadas de las pendientes.

## Ejemplo de alcance

Desde una página interna, comprobá que el enlace hacia contacto llegue a /#contacto. Una referencia a #contacto sola busca el destino dentro del documento actual.
