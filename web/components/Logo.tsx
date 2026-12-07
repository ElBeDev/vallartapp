import { SITE_NAME } from '@/lib/site';

/** Marca provisional: un sol que se pone en el mar + el nombre. Cambia sola con NEXT_PUBLIC_SITE_NAME. */
export function Logo({ light = false }: { light?: boolean }) {
  const [first, ...rest] = SITE_NAME.split(' ');
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
        <circle cx="20" cy="20" r="19" fill={light ? 'rgb(255 255 255 / 0.12)' : 'var(--color-noche)'} />
        <circle cx="20" cy="21" r="8" fill="var(--color-mango)" />
        <rect x="6" y="21" width="28" height="13" fill={light ? 'transparent' : 'var(--color-noche)'} />
        <path d="M7 25c3.2-2 6.4-2 9.6 0s6.4 2 9.6 0 4.8-1.4 6.8-.6" fill="none" stroke={light ? '#fff' : 'var(--color-arena)'} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M10 30c2.6-1.4 5.2-1.4 7.8 0s5.2 1.4 7.8 0 3.4-1 4.4-.5" fill="none" stroke={light ? '#fff' : 'var(--color-arena)'} strokeWidth="2.2" strokeLinecap="round" opacity=".6" />
      </svg>
      <span className="font-display text-[1.35rem] font-extrabold leading-none tracking-tight">
        {first}
        {rest.length > 0 && <span className="text-mango"> {rest.join(' ')}</span>}
      </span>
    </span>
  );
}
