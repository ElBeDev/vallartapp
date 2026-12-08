import Image from 'next/image';
import { photo } from '@/lib/photos';
import { tr, type Lang } from '@/lib/i18n';
import { SITE_NAME, siteTagline } from '@/lib/site';

/** Héroe de la portada: foto a pantalla completa con esquinas redondeadas abajo y "Baja" a la derecha. */
export function Hero({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const p = photo('vallarta-aerea', lang);
  return (
    <section className="relative isolate h-[100svh] min-h-[560px] overflow-hidden rounded-b-[var(--radius-hero)] bg-noche text-white">
      <Image src={p.src} alt={p.alt} fill priority sizes="100vw" className="hero-zoom -z-10 object-cover" />
      <span className="absolute inset-0 -z-10 bg-gradient-to-b from-noche/50 via-transparent to-noche/75" />
      <div className="wrap flex h-full flex-col justify-end pb-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-4 text-mango">Puerto Vallarta · Riviera Nayarit</p>
            <h1 className="font-display text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.04em]">{SITE_NAME}</h1>
          </div>
          <p className="max-w-xs text-[0.95rem] leading-relaxed text-white/85 md:pb-3">
            {siteTagline(lang)}. {t('Playas, pueblos, sierra y tacos: todo a una lancha o una hora de camino.', 'Beaches, towns, mountains and tacos, all a boat ride or an hour’s drive away.')}
          </p>
        </div>
      </div>
      <a href="#bahia" className="absolute bottom-8 right-5 hidden flex-col items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.3em] text-white/80 [writing-mode:vertical-rl] md:flex">
        {t('Baja', 'Scroll')}
        <span aria-hidden className="bob block h-8 w-px bg-white/70" />
      </a>
      <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[0.65rem] text-white/55">
        {t('Foto', 'Photo')}: {p.author} · {p.license}
      </p>
    </section>
  );
}
