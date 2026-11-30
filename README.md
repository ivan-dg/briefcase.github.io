# Ivan Gustin · Portfolio

Portafolio bilingüe de Ivan Gustin construido con **Astro**. Genera sitio estático, usa imágenes optimizadas y mantiene el contenido de proyectos en una sola fuente de datos.

## Requisitos

- Node.js 20.3 o superior
- Firebase CLI para publicar

## Comandos

```bash
npm install
npm run dev      # servidor local en http://localhost:4321
npm run check    # comprobación de tipos de Astro y TypeScript
npm run build    # genera el sitio en dist/
npm run preview  # sirve dist/ localmente
```

## Estructura

```text
src/
  components/             # hero, tarjetas, galería, cabecera y pie
  data/projects.ts        # fuente única de proyectos, enlaces y traducciones
  i18n/                   # idiomas, textos de interfaz y rutas
  layouts/BaseLayout.astro
  pages/                  # rutas en español
  pages/en/               # rutas en inglés
  scripts/site.ts         # revelados, parallax, controles de galería y lightbox
  styles/global.css       # sistema visual y responsive
public/                   # favicon, manifiesto y robots
assets/                   # imágenes originales del portafolio
dist/                     # sitio generado
node_modules/             # dependencias instaladas
.astro/                   # caché de Astro
```

## Rutas

- Español: `/`, `/project/<slug>/`
- Inglés: `/en/`, `/en/project/<slug>/`
- Página no encontrada: `404.html`

El selector de idioma conserva el proyecto actual. Las URL antiguas con formato hash (`#/project/<id>`) se redirigen al slug nuevo cuando se abre la portada.

## Agregar un proyecto

1. Coloca las imágenes en `assets/`.
2. Agrega una entrada en `src/data/projects.ts` con `slug`, título, categoría, resumen, descripción, características, colores, imágenes y enlaces.
3. Añade los textos en español e inglés. No hace falta crear rutas: las páginas se generan automáticamente desde `projects`.

Los slugs deben ser minúsculos y usar guiones. El color `accent` define el fondo de la galería y `galleryInk` controla si el texto es claro u oscuro.

## Diseño y movimiento

- Tipografías Kanit, Instrument Sans y Space Mono alojadas localmente con Fontsource.
- Las tarjetas y sus portadas usan transiciones compartidas de Astro hacia el detalle.
- Las apariciones al hacer scroll usan `IntersectionObserver` y se desactivan sin JavaScript.
- El hero responde al puntero solo en dispositivos con puntero fino.
- Se respeta `prefers-reduced-motion` en animaciones, parallax, transiciones y galería.
- Las imágenes se procesan en formatos modernos y tamaños responsivos.

## Despliegue

La configuración de Firebase publica `dist`:

```bash
npm run build
firebase deploy --only hosting
```

El proyecto Firebase configurado es `portfolio-f90eb`. Para usar otro dominio, cambia `site` en `astro.config.mjs` o define `PUBLIC_SITE_URL` antes de compilar. La URL de `public/robots.txt` debe actualizarse junto con el dominio.
