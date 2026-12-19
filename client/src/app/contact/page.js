import ContactSection from '@/components/home/ContactSection';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Contact',
  path: '/contact',
  description: "Start a project with Envy's Elegance: websites, apps, Shopify, WordPress, social media and campaigns.",
});

export default function ContactPage() {
  return (
    <>
      <h1 className="sr-only">Contact Envy’s Elegance</h1>
      <ContactSection standalone />
    </>
  );
}
