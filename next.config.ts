import type { NextConfig } from 'next';
import { SEO_REDIRECTS } from './src/config/seoRedirects';

// Local S3 storage (docker-compose.storage.yml) — `next dev` only, never in a production build.
const isDev = process.env.NODE_ENV === 'development';

const nextConfig: NextConfig = {
  // statusCode 301 (not `permanent: true`, which sends 308) to match the SEO sheet.
  async redirects() {
    return [
      ...SEO_REDIRECTS.map(({ source, destination }) => ({
        source,
        destination,
        statusCode: 301 as const,
      })),
      // /<category>/<course>/schedule → /<category>/<course>#schedules
      // (Google crawls "/schedule" as a path; the page section is the #schedules
      // anchor.) The first segment excludes non-course top-level routes.
      {
        source: '/:categoryUri((?!(?:blogs|courses|pay|checkout|api|_next)/)[^/]+)/:courseUri/schedule',
        destination: '/:categoryUri/:courseUri#schedules',
        statusCode: 301 as const,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.s3.ap-south-1.amazonaws.com',
      },
      ...(isDev ? [{ protocol: 'http' as const, hostname: 'localhost', port: '9100' }] : []),
    ],
    // Next blocks images from localhost unless this is on.
    dangerouslyAllowLocalIP: isDev,
    // 31 days. S3 images use public, non-expiring URLs with a fresh UUID key per
    // upload, so a cached copy never goes out of date. Older S3 objects send no
    // Cache-Control, so this value decides how often they are re-downloaded; a
    // short TTL causes needless re-fetches that can hit Next's 7 s timeout.
    // When replacing a file in /public/images, give it a new filename.
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
