# Ruta Ambiental

Web informativa multipágina sobre la carrera de Ingeniería Ambiental de la Universidad Continental (Huancayo), con una ruta interactiva gamificada.

Páginas: inicio, la carrera, campos laborales, egresados, sueldos, investigación y premios, oportunidades, encuesta y ruta interactiva. En la ruta, el visitante recorre un mapa con ocho campos laborales. En cada estación lee una ficha, conoce el testimonio de un egresado real, resuelve una misión con casos y gana puntos, sellos e insignias. También tiene un tablero de oportunidades (PEU, prácticas y fondos).

Prototipo de propuesta académica derivado de una encuesta a 147 estudiantes de Ingeniería Ambiental (diciembre de 2026). No es un sitio oficial de ninguna universidad.

## Cómo editar el contenido

Los datos (campos, oportunidades, casos de éxito, sueldos) están en `assets/app.js`, entre los comentarios `CONTENIDO` y `fin del contenido`. Los estilos están en `assets/estilo.css` y el texto de cada página en su archivo `.html`:

- `CAMPOS`: cada campo laboral, su texto, sus cursos, su persona y su misión (2 preguntas).
- `OPS`: el tablero de oportunidades con su enlace oficial.
- `NIVELES` e `INSIGNIAS`: los puntos de cada nivel y las reglas de cada insignia.

### Agregar un egresado real

Cambia `persona:null` por:

```js
persona:{nombre:"Nombre Apellido", cargo:"Especialista ambiental", lugar:"Institución", promocion:"2019", cita:"Frase corta en sus palabras", video:"https://enlace-al-video"}
```

Publica a una persona solo con su consentimiento informado firmado (Ley N.º 29733).

## Cómo funciona

- Son páginas HTML que comparten `assets/estilo.css` y `assets/app.js`, sin compilación ni dependencias.
- El progreso de cada visitante (puntos, sellos, misiones) se guarda en su propio navegador.
- Las fotos de `img/` son imágenes ilustrativas generadas con IA; no muestran a egresados reales.
- Se publica sola en GitHub Pages con el flujo `.github/workflows/pages.yml` cada vez que se sube un cambio a `main`.

## Siguiente paso posible

Para guardar el progreso de todos los estudiantes y ver estadísticas (por ejemplo, cuántos conocen los PEU), se puede conectar un backend gratuito como Supabase o Firebase.
