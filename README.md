# Ruta Ambiental

Web gamificada para que escolares y estudiantes conozcan en qué trabaja un ingeniero ambiental.

El visitante recorre un mapa con siete campos laborales (fiscalización, agua y saneamiento, minería y energía, consultoría y EIA, gestión municipal y residuos, investigación y emprendimiento verde). En cada estación lee una ficha, conoce el testimonio de un egresado real, resuelve una misión con casos y gana puntos, sellos e insignias. También tiene un tablero de oportunidades (PEU, prácticas y fondos).

Prototipo de propuesta académica derivado de una encuesta a 147 estudiantes de Ingeniería Ambiental (diciembre de 2026). No es un sitio oficial de ninguna universidad.

## Cómo editar el contenido

Todo el contenido está en `index.html`, entre los comentarios `CONTENIDO` y `fin del contenido`:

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

- Es una sola página HTML, sin compilación ni dependencias.
- El progreso de cada visitante (puntos, sellos, misiones) se guarda en su propio navegador.
- Las fotos de `img/` son imágenes ilustrativas generadas con IA; no muestran a egresados reales.
- Se publica sola en GitHub Pages con el flujo `.github/workflows/pages.yml` cada vez que se sube un cambio a `main`.

## Siguiente paso posible

Para guardar el progreso de todos los estudiantes y ver estadísticas (por ejemplo, cuántos conocen los PEU), se puede conectar un backend gratuito como Supabase o Firebase.
