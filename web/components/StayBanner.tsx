import { tr, type Lang } from '@/lib/i18n';
import { BookingWidget } from './BookingWidget';

/** El buscador de hoteles en una banda azul, para cerrar una página. Abre Booking: nunca en páginas que hablen de
 *  alcohol o de bares. Qué lleva cada página: docs/web/plan-botones-que-pagan.md. */
export function StayBanner({ src, lang }: { src: string; lang: Lang }) {
  const t = tr(lang);
  return (
    <section className="grid items-center gap-8 rounded-[var(--radius-hero)] bg-noche p-8 text-white sm:p-12 lg:grid-cols-[1fr_420px]">
      <div>
        <h2 className="text-3xl font-extrabold sm:text-4xl">{t('Compara precios por fecha', 'Compare prices by date')}</h2>
        <p className="mt-3 max-w-md text-white/80">{t('Escoge el destino y tus fechas: te mostramos la disponibilidad de toda la zona.', 'Pick a destination and your dates to see availability across the area.')}</p>
      </div>
      <BookingWidget compact lang={lang} src={src} />
    </section>
  );
}
