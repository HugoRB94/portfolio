# Portfolio · Hugo Rodríguez Barreiro

Web personal hecha con [Astro](https://astro.build), en español (`/`) e inglés (`/en/`), publicada en Vercel en **https://hugo-rodriguez.vercel.app**.

## En local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| Textos, proyectos, experiencia y formación (ES y EN) | `src/data/content.ts` |
| Foto | `public/img/hugo.jpg` (si no existe, salen tus iniciales) |
| Diseño de la página | `src/components/Page.astro` |
| Colores, fuentes y modo oscuro | `src/components/Base.astro` |

La sección «Más en GitHub» lee tus repos públicos en cada despliegue y deja fuera los que ya aparecen como destacados y el propio repo `portfolio`. Si cuelgas un repo nuevo, aparecerá en el siguiente despliegue. Para evitar el límite de peticiones de GitHub, puedes añadir en Vercel una variable `GITHUB_TOKEN` con un token de solo lectura (opcional).

## Despliegue

Cada `git push` a `main` publica la web en Vercel automáticamente. Las demás ramas generan una URL de vista previa.
