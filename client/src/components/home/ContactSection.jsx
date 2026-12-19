import { site } from '@/lib/site';
import { Contours, Eyebrow, SwashWord } from '@/components/common/Marks';
import ContactForm from './ContactForm';

export default function ContactSection({ standalone = false }) {
  return (
    <section id="contact" className="relative scroll-mt-[var(--nav-h)] overflow-hidden bg-paper py-24 sm:py-32">
      <Contours lines={40} />
      <div className="container-x relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow no={standalone ? undefined : '06'}>Start a project</Eyebrow>
          <h2 className="mt-8 font-display text-5xl leading-[1.02] sm:text-7xl">
            Let’s make something
            <span className="mt-2 block text-red"><SwashWord word="Elegant" /></span>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-ink/75">
            Tell us a little about what you need. We will reply with questions, a rough plan and an honest price range.
          </p>
          <dl className="mt-12 space-y-6 border-t border-ink/20 pt-8">
            <div>
              <dt className="label text-ink/50">Email</dt>
              <dd className="mt-2 font-display text-2xl"><a href={`mailto:${site.email}`} className="hover:text-red">{site.email}</a></dd>
            </div>
            <div>
              <dt className="label text-ink/50">Studio</dt>
              <dd className="mt-2 font-display text-2xl">{site.city}</dd>
            </div>
          </dl>
        </div>
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
