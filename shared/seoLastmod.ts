// Sitemap <lastmod> dates that cannot be derived from the DB (no `updated_at` on `boats`,
// static landings have no timestamp). Bump BY HAND when the content of that page changes:
// Google only trusts lastmod if it moves with real edits.

/** subir a mano al cambiar el contenido de las fichas de barco */
export const BOAT_PAGES_LASTMOD = "2026-12-31";

/** Landings del segmento con licencia: subir a mano al cambiar su contenido. */
export const LICENSED_LANDING_LASTMOD = "2026-11-24";
export const CAPTAINED_LANDING_LASTMOD = "2027-01-01";
export const TITULIN_PILLAR_LASTMOD = "2026-11-24";
export const TOSSA_LANDING_LASTMOD = "2027-01-01";
/** Blanes landing: bump by hand on content or title edits. */
export const BLANES_LANDING_LASTMOD = "2027-01-01";

/** Fecha de la última edición real del contenido de llms.txt / llms-full.txt (8 idiomas): subir a mano al cambiarlos. */
export const LLMS_CONTENT_LASTMOD = "2026-12-26";

/** Hub de Escola Nàutica Blanes (es/ca/en): subir a mano al cambiar su copy en shared/escolaNauticaHub.ts. */
export const SCHOOL_HUB_LASTMOD = "2026-12-22";
