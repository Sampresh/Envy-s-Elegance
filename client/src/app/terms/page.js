import LegalPage from '@/components/common/LegalPage';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = buildMetadata({ title: 'Terms', path: '/terms' });

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms"
      updated="17 December 2026"
      intro="The short version of how this website may be used. Project work is covered by a separate written agreement."
      sections={[
        ['Using this site', `This site is run by ${site.name}, ${site.city}. You may browse it and contact us through it. Please do not try to break, overload or misuse it.`],
        ['Content', 'Text, designs and code on this site belong to Envy’s Elegance unless stated otherwise. Do not copy them without permission.'],
        ['Projects', 'Prices, timelines and ownership for client work are set in a written proposal and agreement for each project. Nothing on this site is a binding offer.'],
        ['Liability', 'We keep this site accurate, but it is provided as is. We are not liable for losses caused by relying on it.'],
        ['Contact', `Questions about these terms: ${site.email}.`],
      ]}
    />
  );
}
