import { appContent } from '@/lib/contenido';
import { isLang } from '@/lib/i18n';

// GET /contenido/v1/es.json y /contenido/v1/en.json: lo que lee la app (lib/contenido.ts).
export const dynamic = 'force-static';
export const dynamicParams = false;
export const revalidate = 300; // = REVALIDATE_SECONDS (lib/data.ts); Next exige un número literal

export function generateStaticParams() {
  return [{ file: 'es.json' }, { file: 'en.json' }];
}

export async function GET(_request: Request, ctx: RouteContext<'/contenido/v1/[file]'>) {
  const lang = (await ctx.params).file.replace(/\.json$/, '');
  if (!isLang(lang)) return new Response('Not found', { status: 404 });
  return Response.json(await appContent(lang), { headers: { 'X-Robots-Tag': 'noindex' } });
}
