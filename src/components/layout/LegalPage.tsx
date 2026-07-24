export function LegalPage({
  title,
  updated = "July 2026",
  sections,
}: {
  title: string;
  updated?: string;
  sections: { heading: string; body: string }[];
}) {
  return (
    <article className="px-6 pb-28 pt-40 sm:px-10 md:pt-48">
      <div className="mx-auto max-w-2xl">
        <p className="eyebrow mb-6">Legal</p>
        <h1 className="display text-4xl text-ivory sm:text-5xl">{title}</h1>
        <p className="mt-4 text-xs tracking-[0.1em] uppercase text-stone/60">
          Last updated {updated}
        </p>
        <div className="mt-12 space-y-10">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="display text-xl text-ivory">{s.heading}</h2>
              <p className="mt-3 text-sm leading-relaxed text-stone">{s.body}</p>
            </section>
          ))}
        </div>
        <p className="mt-16 border-t border-ivory/10 pt-6 text-xs leading-relaxed text-stone/60">
          AURELIA is a fictional restaurant and this website is a demonstration. These
          documents are structural placeholders and are not legal advice; have them
          reviewed and completed by a qualified adviser before any live use.
        </p>
      </div>
    </article>
  );
}
