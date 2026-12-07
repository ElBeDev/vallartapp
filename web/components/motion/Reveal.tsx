'use client';

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';

/**
 * Aparece al entrar en pantalla (subiendo y, si se pide, girando). El CSS está en globals.css
 * ([data-reveal]); con "reducir movimiento" se muestra quieto desde el inicio.
 */
export function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  rotateFrom,
  rotateTo,
  className,
  style,
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  rotateFrom?: number;
  rotateTo?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.setAttribute('data-shown', '');
            io.disconnect();
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const vars = {
    '--reveal-delay': `${delay}ms`,
    ...(rotateFrom !== undefined && { '--reveal-rotate': `${rotateFrom}deg` }),
    ...(rotateTo !== undefined && { '--reveal-to': `${rotateTo}deg` }),
    ...style,
  } as CSSProperties;

  return (
    <Tag ref={ref} data-reveal="" className={className} style={vars}>
      {children}
    </Tag>
  );
}
