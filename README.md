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
- [Prism & Orb, Michael Dziedzic](https://unsplash.com/photos/glass-sphere-and-prism-with-light-gEN5Btvf2Eg) · fotografía ilustrativa de óptica bajo la licencia de Unsplash.

Los enlaces y el contenido reutilizado se mantienen en `src/content.ts`.
