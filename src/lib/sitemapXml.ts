// changefreq / priority are intentionally not emitted — Google ignores both.
// lastmod must only move when the page content actually changes, so callers
// pass a content timestamp (record updatedAt or a fixed date), never "now".

export type SitemapUrlEntry = {
  loc: string;
  lastmod: string | Date;
};

export type SitemapIndexEntry = {
  loc: string;
  /** Omitted when the sub-sitemap has no entries to date it by. */
  lastmod?: string | Date;
};

function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '"': return '&quot;';
      default:  return '&apos;';
    }
  });
}

function toIsoString(value: string | Date): string {
  return value instanceof Date ? value.toISOString() : value;
}

/** Most recent of the given timestamps, or undefined for an empty list. */
export function latestDate(values: (string | Date)[]): Date | undefined {
  let latest: Date | undefined;
  for (const value of values) {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) continue;
    if (!latest || date > latest) latest = date;
  }
  return latest;
}

function stylesheetTag(xslHref?: string): string {
  return xslHref ? `<?xml-stylesheet type="text/xsl" href="${xslHref}"?>\n` : '';
}

export function buildUrlsetXml(entries: SitemapUrlEntry[], xslHref = '/sitemap-urlset.xsl'): string {
  const urls = entries
    .map(
      (entry) =>
        `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${toIsoString(entry.lastmod)}</lastmod>\n  </url>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n${stylesheetTag(xslHref)}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
}

export function buildSitemapIndexXml(entries: SitemapIndexEntry[], xslHref = '/sitemap-index.xsl'): string {
  const sitemaps = entries
    .map((entry) => {
      const lastmod = entry.lastmod ? `\n    <lastmod>${toIsoString(entry.lastmod)}</lastmod>` : '';
      return `  <sitemap>\n    <loc>${escapeXml(entry.loc)}</loc>${lastmod}\n  </sitemap>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n${stylesheetTag(xslHref)}<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemaps}\n</sitemapindex>`;
}

// ─── Static pages ─────────────────────────────────────────────────────────────
// Non-enumerable routes only — courses, blogs and categories each have their own
// sitemap. These pages have no DB record to date them by, so each carries a fixed
// lastmod: bump a page's date only when that page's content is changed.
export const STATIC_PAGES: { path: string; lastmod: string }[] = [
  { path: '',                lastmod: '2026-12-13' },
  { path: '/blogs',          lastmod: '2026-12-13' },
  { path: '/about-us',       lastmod: '2026-12-13' },
  { path: '/contact-us',     lastmod: '2026-12-13' },
  { path: '/privacy-policy', lastmod: '2026-12-13' },
  { path: '/refund-policy',  lastmod: '2026-12-13' },
  { path: '/terms-of-use',   lastmod: '2026-12-13' },
];
