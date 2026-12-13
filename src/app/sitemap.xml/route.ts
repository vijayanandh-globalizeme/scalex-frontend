import { buildSitemapIndexXml, latestDate, STATIC_PAGES } from '@/lib/sitemapXml';
import { getSiteOrigin } from '@/lib/site';
import { fetchSitemapCourses } from '@/services/courseApi';
import { fetchSitemapCategories } from '@/services/categoryApi';
import { fetchSitemapBlogs } from '@/services/blogApi';

export const revalidate = 3600;

export async function GET() {
  const origin = getSiteOrigin();
  const [categories, courses, blogs] = await Promise.all([
    fetchSitemapCategories(),
    fetchSitemapCourses(),
    fetchSitemapBlogs(),
  ]);

  // Each sub-sitemap's lastmod is the newest lastmod inside it, so it only
  // moves when something in that sitemap actually changed.
  const xml = buildSitemapIndexXml([
    { loc: `${origin}/static-sitemap.xml`,   lastmod: latestDate(STATIC_PAGES.map((p) => p.lastmod)) },
    { loc: `${origin}/category-sitemap.xml`, lastmod: latestDate(categories.map((c) => c.updatedAt)) },
    { loc: `${origin}/courses-sitemap.xml`,  lastmod: latestDate(courses.map((c) => c.updatedAt)) },
    { loc: `${origin}/blogs-sitemap.xml`,    lastmod: latestDate(blogs.map((b) => b.updatedAt)) },
  ]);

  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
