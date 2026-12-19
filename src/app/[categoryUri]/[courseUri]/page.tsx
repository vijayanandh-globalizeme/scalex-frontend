import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  CourseDetailBodySection,
  CourseDetailHeroSection,
  CourseDetailPageShell,
  CourseEnterpriseSection,
  TechnicalCourseHeroSection,
} from '@/components/course-detail';
import JsonLd from '@/components/seo/JsonLd';
import { getCourseOverview } from '@/app/actions/courseActions';
import { buildCourseDetailProps, buildTechnicalCourseProps } from '@/lib/coursePropsFromApi';
import { fetchSetting } from '@/services/layoutApi';
import { fetchCompanyLogos } from '@/services/companyRelationApi';
import { SITE_NAME, getSiteOrigin } from '@/lib/site';
import type { ApiCourseOverview } from '@/services/courseApi';

type PageProps = {
  params: Promise<{ categoryUri: string; courseUri: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { categoryUri, courseUri } = await params;
  const course = await getCourseOverview(courseUri, categoryUri);

  if (!course) return { title: 'Course Not Found' };

  const title       = course.seo?.metaTitle       ?? course.title;
  const description = course.seo?.metaDescription ?? course.details?.aboutContent ?? '';
  const canonical   = `${getSiteOrigin()}/${categoryUri}/${courseUri}`;
  const shareImage  = { url: course.featureImage.url, alt: course.title };

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: canonical,
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [shareImage],
    },
    ...(course.seo?.metaKeywords ? { keywords: course.seo.metaKeywords } : {}),
    ...(course.noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Raw JSON-LD pasted by admins in "FAQ Schema" — output verbatim if it parses. */
function parseFaqSchema(raw: string | null | undefined): Record<string, unknown> | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Course JSON-LD. Admins enter name / description / language in the course editor's
 * schema fields; url, provider and hasCourseInstance are filled in here per course.
 */
function buildCourseJsonLd(course: ApiCourseOverview, canonicalUrl: string): Record<string, unknown> {
  const details = course.details;
  const name = details?.reviewSchemaName?.trim() || course.title;
  const description = details?.reviewSchemaDescription?.trim() || course.shortDescription || undefined;
  const inLanguage = details?.reviewSchemaLanguage?.trim() || undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name,
    description,
    url: canonicalUrl,
    // @id links to the site-wide Organization node from the root layout; name/url kept for validators that don't resolve references
    provider: { '@type': 'Organization', '@id': `${getSiteOrigin()}/#organization`, name: SITE_NAME, url: getSiteOrigin() },
    inLanguage,
    hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online' },
  };
}

const DEFAULT_FORM = {
  title: "Share your details and get personalized guidance",
  purposes: [
    { id: 'training', label: 'Training' },
    { id: 'certification', label: 'Certification' },
    { id: 'job-preparation', label: 'Job Preparation' },
    { id: 'upskilling', label: 'Upskilling' },
    { id: 'exploring', label: 'Exploring' },
    { id: 'others', label: 'Others' },
  ],
  termsHref: '/terms-of-use',
  privacyHref: '/privacy-policy',
  ctaLabel: 'Talk to Our Expert',
};

export default async function CourseDetailPage({ params }: PageProps) {
  const { categoryUri, courseUri } = await params;

  const [course, settingsData, companyLogos] = await Promise.all([
    getCourseOverview(courseUri, categoryUri),
    fetchSetting(),
    fetchCompanyLogos(),
  ]);

  if (!course) notFound();

  const settings   = settingsData ?? {};
  const isTechnical = course.templateType === 'TECHNICAL' || course.templateType === 'BOOTCAMP';

  const canonical = `${getSiteOrigin()}/${categoryUri}/${courseUri}`;
  const faqJsonLd = parseFaqSchema(course.details?.faqSchema);
  const courseJsonLd = buildCourseJsonLd(course, canonical);
  const jsonLd = (
    <>
      <JsonLd data={courseJsonLd} />
      {faqJsonLd ? <JsonLd data={faqJsonLd} /> : null}
    </>
  );

  if (isTechnical) {
    const props = buildTechnicalCourseProps(course, categoryUri, courseUri, settings, undefined, companyLogos);
    return (
      <CourseDetailPageShell form={DEFAULT_FORM}>
        {jsonLd}
        <TechnicalCourseHeroSection {...props} />
        <CourseEnterpriseSection compact />
        <CourseDetailBodySection courseUri={courseUri} categoryUri={categoryUri} isTechnical phone={settings.CONTACT_WHATSAPP_NO} courseDetails={course} settings={settings} />
      </CourseDetailPageShell>
    );
  }

  const props = buildCourseDetailProps(course, categoryUri, courseUri, settings, undefined, companyLogos);
  return (
    <CourseDetailPageShell form={DEFAULT_FORM}>
      {jsonLd}
      <CourseDetailHeroSection {...props} />
      <CourseEnterpriseSection />
      <CourseDetailBodySection courseUri={courseUri} categoryUri={categoryUri} phone={settings.CONTACT_WHATSAPP_NO} courseDetails={course} settings={settings} />
    </CourseDetailPageShell>
  );
}