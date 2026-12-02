// La inspección de Thomas: mide la página en el navegador del visitante.
// Aquí solo se mide; los textos y la presentación están en components/ThomasReview.astro.

export interface Measures {
  /** Segundos hasta que la página termina de cargar (null si el navegador no lo da). */
  load: number | null;
  images: { total: number; described: number };
  headings: { ok: boolean };
  links: { total: number; broken: number };
}

/** Segundos de carga a partir de los que suspende. */
export const MAX_LOAD = 2.5;

export function inspect(doc: Document = document): Measures {
  return {
    load: measureLoad(),
    images: measureImages(doc),
    headings: measureHeadings(doc),
    links: measureLinks(doc),
  };
}

/* Carga: dato del propio navegador (Performance API) */

function measureLoad(): number | null {
  const [nav] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
  return nav && nav.loadEventEnd > 0 ? nav.loadEventEnd / 1000 : null;
}

/* Imágenes, encabezados y enlaces */

function measureImages(doc: Document) {
  const images = [...doc.querySelectorAll<HTMLImageElement>('main img')];
  const described = images.filter((img) => img.alt.trim() !== '');
  return { total: images.length, described: described.length };
}

// Un solo h1 y ningún salto de nivel (de h2 a h4, por ejemplo).
function measureHeadings(doc: Document) {
  const levels = [...doc.querySelectorAll('h1, h2, h3, h4, h5, h6')].map((h) => Number(h.tagName[1]));
  const oneTitle = levels.filter((l) => l === 1).length === 1;
  const noJumps = levels.every((l, i) => i === 0 || l - levels[i - 1] <= 1);
  return { ok: levels[0] === 1 && oneTitle && noJumps };
}

// Todos con nombre, y los internos (#seccion) apuntando a algo que existe.
function measureLinks(doc: Document) {
  const links = [...doc.querySelectorAll<HTMLAnchorElement>('header a[href], main a[href], footer a[href]')];
  const broken = links.filter((a) => {
    const imageAlt = a.querySelector('img')?.alt ?? '';
    const name = a.getAttribute('aria-label') || a.textContent?.trim() || imageAlt;
    const hash = a.getAttribute('href')!;
    const lost = hash.startsWith('#') && hash.length > 1 && !doc.getElementById(hash.slice(1));
    return !name || lost;
  });
  return { total: links.length, broken: broken.length };
}
