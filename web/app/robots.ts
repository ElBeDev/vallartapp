import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  // /ir/ y /reservar solo redirigen a terceros: no hay nada que indexar.
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/ir/', '/reservar'] }], sitemap: `${SITE_URL}/sitemap.xml` };
}
