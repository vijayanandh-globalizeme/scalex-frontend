import type { NextConfig } from 'next';
import { SEO_REDIRECTS } from './src/config/seoRedirects';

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
    ],
    // Must be less than DOWNLOAD_TTL (86400 s) so Next.js always re-fetches
    // the optimized image before the presigned S3 URL expires.
    minimumCacheTTL: 82800,
  },
};

export default nextConfig;
