import { Bricolage_Grotesque, Figtree } from 'next/font/google';

// Una sola definición para el layout y la 404 global: si cada archivo llama a next/font con opciones
// distintas, Turbopack en desarrollo falla ("next/font/google queries have exactly one entry").
export const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap', weight: ['500', '700', '800'] });
export const sans = Figtree({ subsets: ['latin'], variable: '--font-figtree', display: 'swap' });
