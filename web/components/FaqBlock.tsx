import { SectionTitle } from '@/components/PageHero';

/** Preguntas con su FAQPage para Google. Las usan las fichas (lib/lugares-detalle.ts) y la lista de restaurantes. */
export function FaqBlock({ title, faqs }: { title: string; faqs: { q: string; a: string }[] }) {
  if (faqs.length === 0) return null;
  return (
    <section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          }).replace(/</g, '\\u003c'),
        }}
      />
      <SectionTitle title={title} />
      <dl className="grid gap-3 lg:grid-cols-2">
        {faqs.map((f) => (
          <div key={f.q} className="rounded-2xl bg-white p-5 ring-1 ring-linea">
            <dt className="font-display text-lg font-bold">{f.q}</dt>
            <dd className="mt-2 leading-relaxed text-tinta">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
