'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown, Map, Menu, Smartphone, X } from 'lucide-react';
import { href, otherLangPath, tr, type Lang } from '@/lib/i18n';
import type { NavItem } from '@/lib/nav';
import { Logo } from './Logo';

/**
 * Encabezado fijo. Sobre el héroe de la portada va transparente con texto blanco (`overlay`) y al
 * bajar se vuelve sólido. Los menús se abren con hover o con foco (teclado) sin JS; en celular hay
 * un panel de pantalla completa.
 */
export function SiteHeader({ nav, lang, overlay = false }: { nav: NavItem[]; lang: Lang; overlay?: boolean }) {
  const t = tr(lang);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Cierra el menú del celular al navegar.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const light = overlay && !scrolled && !open;
  const other = otherLangPath(pathname);
  const mapHref = href(lang, '/mapa');
  const destinosHref = href(lang, '/destinos');

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${light ? 'text-white' : 'bg-arena/95 text-noche shadow-[0_1px_0_var(--color-linea)] backdrop-blur'}`}
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link href={href(lang, '/')} aria-label={t('Inicio', 'Home')} className="shrink-0">
          <Logo light={light} />
        </Link>

        <nav aria-label={t('Principal', 'Main')} className="hidden items-center gap-1 lg:flex">
          {nav.map((item) =>
            item.groups ? (
              <div key={item.href} className="group relative">
                <Link href={item.href} className="flex items-center gap-1 rounded-lg px-3 py-2 text-[0.9rem] font-semibold">
                  {item.label}
                  <ChevronDown aria-hidden className="h-4 w-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                </Link>
                <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className={`grid gap-x-8 gap-y-5 rounded-2xl bg-white p-6 text-noche shadow-xl ring-1 ring-linea ${item.groups.length > 2 ? 'w-[760px] grid-cols-3' : item.groups.length === 2 ? 'w-[520px] grid-cols-2' : 'w-[300px]'}`}>
                    {item.groups.map((g, i) => (
                      <div key={g.title ?? i}>
                        {g.title && <p className="eyebrow mb-2 text-mango-2">{g.title}</p>}
                        <ul className="space-y-1">
                          {g.links.map((l) => (
                            <li key={l.href}>
                              <Link href={l.href} className="block rounded-md py-1 text-sm text-tinta hover:text-noche">
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-[0.9rem] font-semibold">
                {item.href === mapHref && <Map aria-hidden className="h-4 w-4" />}
                {item.label}
              </Link>
            ),
          )}
          <Link href={href(lang, '/eventos')} className="ml-2 rounded-full border border-current px-4 py-1.5 text-[0.85rem] font-semibold">
            {t('Eventos', 'Events')}
          </Link>
          <Link href={href(lang, '/app')} aria-label={t('Descarga la app', 'Get the app')} className="ml-1 rounded-lg p-2">
            <Smartphone aria-hidden className="h-5 w-5" />
          </Link>
          <Link href={other.path} hrefLang={other.lang} lang={other.lang} aria-label={t('Read this page in English', 'Ver esta página en español')} className="ml-1 rounded-lg px-2 py-2 text-[0.85rem] font-bold">
            {other.lang.toUpperCase()}
          </Link>
        </nav>

        <div className="flex items-center gap-1 lg:hidden">
        <Link href={other.path} hrefLang={other.lang} lang={other.lang} aria-label={t('Read this page in English', 'Ver esta página en español')} className="rounded-lg px-2 py-2 text-sm font-bold">
          {other.lang.toUpperCase()}
        </Link>
        <button type="button" className="rounded-lg p-2" aria-expanded={open} aria-controls="menu-movil" onClick={() => setOpen((v) => !v)}>
          <span className="sr-only">{open ? t('Cerrar menú', 'Close menu') : t('Abrir menú', 'Open menu')}</span>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
        </div>
      </div>

      {open && (
        <div id="menu-movil" className="h-[calc(100dvh-72px)] overflow-y-auto bg-arena px-5 pb-16 pt-2 lg:hidden">
          {nav.map((item) =>
            !item.groups ? (
              <Link key={item.href} href={item.href} className="block border-b border-linea py-3 font-display text-xl font-bold">
                {item.label}
              </Link>
            ) : (
            <details key={item.href} className="border-b border-linea py-3" open={item.href === destinosHref}>
              <summary className="flex cursor-pointer list-none items-center justify-between font-display text-xl font-bold">
                {item.label}
                <ChevronDown aria-hidden className="h-5 w-5" />
              </summary>
              {(
                <div className="mt-3 space-y-4">
                  <Link href={item.href} className="text-sm font-bold text-mango-2">
                    {t('Ver todo', 'See all')}
                  </Link>
                  {item.groups.map((g, i) => (
                    <div key={g.title ?? i}>
                      {g.title && <p className="eyebrow mb-1 text-tinta">{g.title}</p>}
                      <div className="flex flex-wrap gap-2">
                        {g.links.map((l) => (
                          <Link key={l.href} href={l.href} className="rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-linea">
                            {l.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </details>
            ),
          )}
          <div className="mt-6 flex gap-3">
            <Link href={href(lang, '/eventos')} className="btn">
              {t('Eventos', 'Events')}
            </Link>
            <Link href={href(lang, '/app')} className="btn-ghost">
              {t('Descarga la app', 'Get the app')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
