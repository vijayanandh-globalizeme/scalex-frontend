import { fetchSetting } from '@/services/layoutApi';
import ContactPageClient from './ContactPageClient';
import type { Metadata } from 'next';
import { getSiteOrigin } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: `${getSiteOrigin()}/contact-us` },
};

export default async function ContactPage() {
  const s = (await fetchSetting()) ?? {};

  return (
    <ContactPageClient
      phone={s.CONTACT_PHONE_NO ?? '+91 98480 32919'}
      whatsapp={s.CONTACT_WHATSAPP_NO ?? '+91 98480 32919'}
      email={s.CONTACT_EMAIL ?? 'support@edgexlearning.com'}
      address={s.CONTACT_ADDRESS ?? 'Koramangala, Bengaluru 560034'}
      addressState={s.CONTACT_ADDRESS_STATE ?? 'Karnataka'}
      addressCountry={s.CONTACT_ADDRESS_COUNTRY ?? 'India'}
      addressPincode={s.CONTACT_ADDRESS_PINCODE ?? ''}
    />
  );
}
