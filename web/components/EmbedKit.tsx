'use client';

import { useState } from 'react';
import { href, tr, type Lang } from '@/lib/i18n';
import { SITE_NAME, SITE_URL } from '@/lib/site';

// Sello y agenda para la web de los negocios (/para-negocios#sello). El enlace de la agenda va fuera del <iframe> y solo con
// el nombre de la marca: es el que cuenta como enlace, y un texto con palabras clave repetido en muchos sitios es lo que
// Google llama esquema de enlaces.

function CopyBox({ code, lang }: { code: string; lang: Lang }) {
  const t = tr(lang);
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setDone(true);
      setTimeout(() => setDone(false), 2500);
    } catch {
      window.prompt(t('Copia este código', 'Copy this code'), code);
    }
  };
  return (
    <div className="mt-5">
      <pre className="overflow-x-auto whitespace-pre-wrap break-all rounded-xl bg-arena p-4 text-xs leading-relaxed text-tinta">{code}</pre>
      <button type="button" onClick={copy} className="btn mt-3" aria-live="polite">
        {done ? t('Copiado', 'Copied') : t('Copiar código', 'Copy code')}
      </button>
    </div>
  );
}

export function EmbedKit({ places, lang }: { places: { name: string; slug: string }[]; lang: Lang }) {
  const t = tr(lang);
  const [slug, setSlug] = useState('');
  const [dark, setDark] = useState(false);
  const tone = dark ? 'oscuro' : 'claro';
  const alt = t(`Encuéntranos en ${SITE_NAME}`, `Find us on ${SITE_NAME}`);
  const title = t('Qué hay en Puerto Vallarta', 'What’s on in Puerto Vallarta');
  const query = [slug && `n=${slug}`, dark && 'tema=oscuro'].filter(Boolean).join('&');
  const src = `${lang === 'en' ? '/en' : ''}/widget${query && `?${query}`}`;
  const badge = `<a href="${SITE_URL}${href(lang, slug ? `/lugar/${slug}` : '/')}"><img src="${SITE_URL}/sello/sello-${tone}.svg" alt="${alt}" width="268" height="64"></a>`;
  const widget = `<iframe src="${SITE_URL}${src}" title="${title}" width="100%" height="560" style="border:0;max-width:440px" loading="lazy"></iframe>\n<p>${t('Guía de Puerto Vallarta', 'Puerto Vallarta guide')}: <a href="${SITE_URL}${href(lang, '/')}">${SITE_NAME}</a></p>`;
  const field = 'mt-1.5 w-full rounded-xl border border-linea bg-white px-4 py-3';

  return (
    <div className="rounded-[var(--radius-xl2)] bg-white p-6 ring-1 ring-linea sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          {t('Tu negocio', 'Your business')}
          <select value={slug} onChange={(e) => setSlug(e.target.value)} className={field}>
            <option value="">{t('Todavía no estoy (lleva a la portada)', 'Not listed yet (links to the home page)')}</option>
            {places.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold">
          {t('Fondo de tu página', 'Your page background')}
          <select value={tone} onChange={(e) => setDark(e.target.value === 'oscuro')} className={field}>
            <option value="claro">{t('Claro', 'Light')}</option>
            <option value="oscuro">{t('Oscuro', 'Dark')}</option>
          </select>
        </label>
      </div>
      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        <div className="min-w-0">
          <h3 className="text-2xl font-bold">{t('El sello', 'The badge')}</h3>
          <p className="mt-2 text-tinta">{t('Lleva a tus clientes a tu ficha: fotos, mapa, contacto y qué hay cerca.', 'Takes your customers to your listing: photos, map, contact details and what’s nearby.')}</p>
          <div className={`mt-5 rounded-xl p-6 ${dark ? 'bg-noche-2' : 'ring-1 ring-linea'}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/sello/sello-${tone}.svg`} alt={alt} width={268} height={64} loading="lazy" />
          </div>
          <CopyBox code={badge} lang={lang} />
        </div>
        <div className="min-w-0">
          <h3 className="text-2xl font-bold">{t('La agenda', 'The events widget')}</h3>
          <p className="mt-2 text-tinta">{t('El clima de tres días y los próximos eventos. Se actualiza sola.', 'A three-day forecast and the next events. It updates itself.')}</p>
          <iframe src={src} title={title} height={560} loading="lazy" className="mt-5 block w-full max-w-[440px] rounded-[20px] ring-1 ring-linea" />
          <CopyBox code={widget} lang={lang} />
        </div>
      </div>
    </div>
  );
}
