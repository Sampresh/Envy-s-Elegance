import PageHeader from './PageHeader';

export default function LegalPage({ title, eyebrow, updated, intro, sections }) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} intro={intro} />
      <section className="bg-paper py-20">
        <div className="container-x max-w-3xl">
          <p className="label text-ink/50">Last updated {updated}</p>
          {sections.map(([h, body]) => (
            <div key={h} className="mt-12">
              <h2 className="font-display text-3xl">{h}</h2>
              <p className="mt-4 leading-relaxed text-ink/80">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
