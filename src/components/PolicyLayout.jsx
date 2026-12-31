export default function PolicyLayout({ title, updated, sections }) {
  return (
    <main className="bg-cream font-body text-text">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
          Luxor Grand Travel
        </p>

        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-emerald-dark sm:text-5xl">
          {title}
        </h1>

        <div className="mt-6 h-px w-24 bg-gold" />

        {updated && (
          <p className="mt-6 text-sm font-medium text-sand">
            Last updated: {updated}
          </p>
        )}

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl font-semibold text-emerald-brand sm:text-2xl">
                {section.heading}
              </h2>

              {section.paragraphs?.map((paragraph, index) => (
                <p key={index} className="mt-3 leading-8 text-muted">
                  {paragraph}
                </p>
              ))}

              {section.items && (
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-8 text-muted marker:text-gold">
                  {section.items.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
