# Escuela Profesional de Física · UNT

Sitio estático de la Escuela Profesional de Física de la Universidad Nacional de Trujillo. Usa Astro, TypeScript y CSS personalizado.

## Desarrollo

Con Node.js 24 y pnpm 11.25.0:

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm build
pnpm preview
```

Abre la ruta `/escuela-fisica-website/` en desarrollo y en la vista previa. Astro genera la salida en `dist/`.

## Publicación

El flujo de GitHub Actions revisa tipos y compila en cada PR a `main`. La rama `main` publica en GitHub Pages. En **Settings → Pages → Build and deployment**, selecciona **GitHub Actions** como origen. Se puede ejecutar el flujo manualmente desde Actions si se necesita repetir un despliegue.

La URL prevista es https://fisica-unt.github.io/escuela-fisica-website/. Si se cambia el dominio o la ruta, actualiza `site` y `base` en `astro.config.mjs`.

## Fuentes y diseño

- [Portal UNT](https://unitru.edu.pe/) y [oferta académica](https://unitru.edu.pe/carreras) · organización por tareas y acceso directo a servicios.
- [Facultad](https://unitru.edu.pe/facultad?id=fym) · nombre, afiliación y correo del decanato.
- [Matemática](https://matesc.unitru.edu.pe/) · jerarquía clara entre escuela y facultad, e imágenes para dar contexto académico.
- [Estadística](https://estadistica.unitru.edu.pe/) · accesos al plan de estudios y a admisión desde la portada.
- [Informática](https://inf.unitru.edu.pe/) · presentación breve de áreas de formación con bloques que se pueden recorrer por separado.
- [Guía de admisión 2026-I, p. 86](https://www.admisionunt.info/docs/GUIA2026--I.pdf#page=86) · descripción de Física. Para requisitos, vacantes y fechas actuales se enlaza al portal de Admisión.
- Fotografías del laboratorio y del equipo premiado aportadas para este sitio. La [nota de la UNT](https://unitru.edu.pe/noticia_item?IDNoticia=1912) documenta el primer puesto.

Los enlaces y el contenido reutilizado se mantienen en `src/content.ts`.

## Directorio y publicaciones

- El directorio de referencia proviene de [CEFUNT](https://cefunt.lat/carrera/#investigacion) y se guarda en `src/faculty.json`. Los perfiles muestran las áreas y los identificadores ORCID disponibles en la fuente.
- Los artículos seleccionados están en `src/content.ts` con enlaces a la revista o al DOI y los identificadores del profesorado correspondiente. Los textos cortos de las tarjetas resumen el tema de cada artículo.
- El [currículo de Física de 2018](https://cefunt.lat/docs/curriculo/curriculo-fisica-2018.pdf) respalda la historia, la misión, la visión, los perfiles y las cifras del plan publicado. CEFUNT facilita también horarios, sílabos y guías de tesis.
- La página de autoridades y comités indica el canal de consulta cuando falta una designación vigente confirmada.

## Plan de estudios, trámites y ubicación

- El contenido en `src/editorial.ts` sintetiza el currículo de Física 2018. Los cursos y los horarios de referencia 2026-II en `src/curriculum-data.json` se basan en el consolidado de CEFUNT.
- Los formularios y manuales originales entregados para la web están en `public/documentos/`. El archivo de tasas cita el TUPA de 2013. Los montos se presentan como referencia histórica.
- El plano de Ciudad Universitaria se adaptó del [mapa de la UNT](https://unitru.edu.pe/campus), con datos de [OpenStreetMap](https://www.openstreetmap.org/copyright).
- La fotografía de la entrega de equipos procede de la [nota de la UNT de 2022](https://unitru.edu.pe/noticia_item?IDNoticia=1176). La fotografía de estudiantes en el laboratorio y el organigrama fueron adjuntados para la web.
