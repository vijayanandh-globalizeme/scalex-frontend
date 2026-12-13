import { buildUrlsetXml, STATIC_PAGES } from '@/lib/sitemapXml';
import { getSiteOrigin } from '@/lib/site';

export const revalidate = 3600;

export async function GET() {
  const origin = getSiteOrigin();

  const xml = buildUrlsetXml(
    STATIC_PAGES.map(({ path, lastmod }) => ({ loc: `${origin}${path}`, lastmod })),
  );

  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
