'use client';

// A dónde pide cada foto next/image: al archivo que ya dejó hecho scripts/hacer-fotos.mjs, no al optimizador de Next.
export default function cargarFoto({ src, width }: { src: string; width: number; quality?: number }): string {
  return `${src.replace('/fotos/', '/fotos-web/').replace(/\.jpg$/, '')}-${width}.webp`;
}
