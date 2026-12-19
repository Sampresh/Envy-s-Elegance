import Hero from '@/components/home/Hero';
import Marquee from '@/components/home/Marquee';
import Intro from '@/components/home/Intro';
import ServicesList from '@/components/home/ServicesList';
import Process from '@/components/home/Process';
import Stack from '@/components/home/Stack';
import Principles from '@/components/home/Principles';
import ContactSection from '@/components/home/ContactSection';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({ path: '/' });

export default function HomePage() {
  return (
    <>
      <h1 className="sr-only">Envy’s Elegance: design, web and app development and digital marketing studio in Kathmandu</h1>
      <Hero />
      <Marquee />
      <Intro />
      <ServicesList />
      <Process />
      <Stack />
      <Principles />
      <ContactSection />
    </>
  );
}
