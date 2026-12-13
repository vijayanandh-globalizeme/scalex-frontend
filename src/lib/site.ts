/** Set in production, e.g. https://example.com (no trailing slash). */
export const SITE_NAME = 'EdgeX Learning';

/** Default meta description . */
export const SITE_DESCRIPTION =
  ' EdgeX Learning offers professional training and certification prep in agile, project management, cloud, and more. Learn from expert trainers and scale your career.';

/** Seed keywords for root metadata; extend per route as content grows. */
export const SITE_KEYWORDS = [
  ' EdgeX Learning',
  'online training',
  'certification prep',
  'PMP',
  'Scrum',
  'agile training',
  'project management courses',
  'corporate training',
] as const;

export function getSiteUrl(): URL {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '');
  try {
    return new URL(raw);
  } catch {
    return new URL('http://localhost:3000');
  }
}

export function getSiteOrigin(): string {
  return getSiteUrl().origin;
}

type OrganizationSettings = Partial<Record<
  | 'CONTACT_PHONE_NO' | 'CONTACT_EMAIL'
  | 'CONTACT_ADDRESS' | 'CONTACT_ADDRESS_CITY' | 'CONTACT_ADDRESS_STATE'
  | 'CONTACT_ADDRESS_PINCODE' | 'CONTACT_ADDRESS_COUNTRY'
  | 'LINKEDIN' | 'TWITTER' | 'FACEBOOK' | 'INSTAGRAM' | 'YOUTUBE' | 'GOOGLE_BUSINESS_PROFILE',
  string
>>;

/** Phone in international form for schema.org: keeps a leading "+", else assumes India (+91). */
function toInternationalPhone(raw: string | undefined): string | undefined {
  const value = raw?.trim();
  if (!value) return undefined;
  if (value.startsWith('+')) return value;
  const digits = value.replace(/\D/g, '').replace(/^0+/, '');
  if (!digits) return undefined;
  return digits.startsWith('91') && digits.length > 10 ? `+${digits}` : `+91 ${digits}`;
}

/** ISO country code where we know it; otherwise the name as entered (schema.org accepts both). */
function toCountryCode(raw: string | undefined): string | undefined {
  const value = raw?.trim();
  if (!value) return undefined;
  return /^india$/i.test(value) ? 'IN' : value;
}

/**
 * Homepage Organization / LocalBusiness JSON-LD (SEO feedback): name, logo,
 * address, phone, and sameAs = Social Links + Google Business Profile, all read
 * from admin Settings. Empty settings are left out rather than sent blank.
 * Shares `@id` with the root Organization node so Google merges the two.
 */
export function getOrganizationJsonLd(settings: OrganizationSettings | undefined): Record<string, unknown> {
  const origin = getSiteOrigin();
  const s = settings ?? {};
  const logo = `${origin}/images/logo.png`;

  const address = {
    '@type': 'PostalAddress',
    streetAddress: s.CONTACT_ADDRESS?.trim() || undefined,
    addressLocality: s.CONTACT_ADDRESS_CITY?.trim() || undefined,
    addressRegion: s.CONTACT_ADDRESS_STATE?.trim() || undefined,
    postalCode: s.CONTACT_ADDRESS_PINCODE?.trim() || undefined,
    addressCountry: toCountryCode(s.CONTACT_ADDRESS_COUNTRY),
  };
  const hasAddress = Object.entries(address).some(([k, v]) => k !== '@type' && v);

  const sameAs = (['LINKEDIN', 'TWITTER', 'FACEBOOK', 'INSTAGRAM', 'YOUTUBE', 'GOOGLE_BUSINESS_PROFILE'] as const)
    .map((key) => s[key]?.trim())
    .filter((url): url is string => !!url);

  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    '@id': `${origin}/#organization`,
    name: SITE_NAME,
    url: origin,
    logo,
    image: logo,
    telephone: toInternationalPhone(s.CONTACT_PHONE_NO),
    email: s.CONTACT_EMAIL?.trim() || undefined,
    address: hasAddress ? address : undefined,
    sameAs: sameAs.length ? sameAs : undefined,
  };

  // JSON.stringify drops undefined values, so blanks never reach the page.
  return data;
}

/** Root JSON-LD: */
export function getRootJsonLd(): Record<string, unknown> {
  const origin = getSiteOrigin();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${origin}/#organization`,
        name: SITE_NAME,
        url: origin,
      },
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        url: origin,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: 'en-US',
        publisher: { '@id': `${origin}/#organization` },
      },
    ],
  };
}
