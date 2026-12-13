import type { Metadata } from 'next';
import { getSiteOrigin } from '@/lib/site';

// blogs/page.tsx is a client component and can't export metadata, so the
// listing page's canonical lives here. blogs/[slug]/layout.tsx sets its own
// canonical, which overrides this one for individual posts.
export const metadata: Metadata = {
  alternates: { canonical: `${getSiteOrigin()}/blogs` },
};

export default function BlogsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
