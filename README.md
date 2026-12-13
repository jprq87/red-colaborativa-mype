# Red Colaborativa de Retos MYPE

## Probar el prototipo

Descomprime el ZIP y abre index.html en un navegador. No necesitas instalar paquetes. Si tienes Python, puedes ejecutar `python -m http.server 8000` en la carpeta del proyecto y visitar http://localhost:8000/.

## Editar el contenido

- En index.html están los textos, las tarjetas G01 a G05, los perfiles P01 a P05 y las preguntas frecuentes. Conserva los identificadores de sección y tarjeta.
- En cada perfil reemplaza el contenido del h3 únicamente por el primer nombre autorizado. Revisa el rubro en strong y confirma el texto del párrafo con cada participante. Actualiza la nota de perfiles referenciales cuando corresponda. Evita datos privados incluso en comentarios y versiones de Git.
- En css/styles.css cambia los colores de :root y los estilos de las tarjetas. assets contiene los SVG y la fuente DM Sans con su licencia OFL.

## Incorporar una guía

1. Copia guias/plantilla.html con otro nombre en esa carpeta. Completa title, categoría, h1, introducción y contenido. Añade ejemplos y listas si hacen falta. También puedes guardar un PDF directamente en guias.
2. Edita la fila correspondiente en js/config.js. Por ejemplo, si existe guias/logistica.html, usa `G01: {status: 'published', url: 'guias/logistica.html'},`. Usa rutas relativas, respetando las mayúsculas. Mantén los demás recursos con estado pending y url null.
3. Revisa el título y la descripción en index.html. Recarga y prueba el enlace Ver guía y el regreso a la biblioteca. Para retirar el enlace, restaura el estado pendiente. Si se desactiva JavaScript se conserva el catálogo estático en preparación.

## Publicar en GitHub Pages

Copia el contenido del proyecto a la raíz de tu repositorio, incluido .nojekyll, comprobando antes si hay archivos propios con el mismo nombre. Guarda los cambios en la rama elegida. Si tu cuenta y repositorio lo permiten, abre Settings → Pages → Deploy from a branch, elige esa rama y /(root), y pulsa Save. Usa la dirección que muestre GitHub al completar el despliegue.

## Comprobar antes de compartir

Prueba en móvil y escritorio. Verifica el menú y Escape, los dos enlaces de portada, la navegación con Tab, las preguntas desplegables, las ilustraciones y la ausencia de desplazamiento horizontal a partir de 320 px. Abre cada guía publicada desde el teléfono. La prueba inicial permite revisar la navegación y el diseño. Para validar la utilidad de los materiales hace falta incorporar los contenidos y confirmar los perfiles.
