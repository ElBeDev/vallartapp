import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/PageHero';
import { alternates, langOf, tr } from '@/lib/i18n';
import { photo, PHOTOS, type PhotoKey } from '@/lib/photos';

export async function generateMetadata({ params }: PageProps<'/[lang]/creditos'>): Promise<Metadata> {
  const lang = langOf(await params);
  const t = tr(lang);
  return {
    title: t('Créditos de las fotos', 'Photo credits'),
    description: t('Autores y licencias de las fotografías del sitio, todas de Wikimedia Commons.', 'Authors and licenses of the photos on this site, all from Wikimedia Commons.'),
    alternates: alternates(lang, '/creditos'),
    robots: { index: false },
  };
}

export default async function CreditsPage({ params }: PageProps<'/[lang]/creditos'>) {
  const lang = langOf(await params);
  const t = tr(lang);
  return (
    <>
      <PageHero
        lang={lang}
        photoKey="rio-cuale"
        kicker={t('Créditos', 'Credits')}
        title={t('Las fotos de esta guía', 'The photos in this guide')}
        lead={t('Todas vienen de Wikimedia Commons con licencia libre. Gracias a quienes las compartieron.', 'They all come from Wikimedia Commons under free licenses. Thanks to everyone who shared them.')}
        crumbs={[{ label: t('Créditos', 'Credits'), href: '/creditos' }]}
      />
      <ul className="wrap grid gap-5 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {(Object.keys(PHOTOS) as PhotoKey[]).map((key) => photo(key, lang)).map((p) => (
          <li key={p.src} className="flex gap-4 rounded-2xl bg-white p-3 ring-1 ring-linea">
            <span className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl">
              <Image src={p.src} alt="" fill sizes="112px" className="object-cover" />
            </span>
            <span className="min-w-0 text-sm">
              <span className="block font-semibold">{p.alt}</span>
              <span className="block text-tinta">
                {p.author} · {p.license}
              </span>
              <a href={p.source} target="_blank" rel="noopener" className="text-mango-2 underline">
                {t('Ver en Commons', 'View on Commons')}
              </a>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
