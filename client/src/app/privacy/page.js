import LegalPage from '@/components/common/LegalPage';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = buildMetadata({ title: 'Privacy', path: '/privacy' });

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy"
      updated="17 December 2026"
      intro="What we collect when you use this site, and what we do with it."
      sections={[
        ['What we collect', 'When you send the contact form we store your name, email, any phone number, company, the services and budget you picked, your message, the page you sent it from, and your IP address and browser details for spam prevention.'],
        ['Why', 'Only to reply to your enquiry and, if we work together, to run the project. We never sell your details or add you to mailing lists without asking.'],
        ['How long', 'Enquiries are kept for up to two years, then deleted, unless they turn into a project, in which case they are kept as long as the project records are.'],
        ['Cookies', 'The public site sets no tracking cookies. The admin area uses a single secure cookie to keep staff signed in.'],
        ['Your rights', `Email ${site.email} to see, correct or delete what we hold about you. We will answer within 30 days.`],
      ]}
    />
  );
}
