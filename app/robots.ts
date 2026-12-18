import type { MetadataRoute } from 'next';
import { getBaseHost, isDevEnvironment } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  const baseHost = getBaseHost();

  if (isDevEnvironment()) {
    return {
      rules: { userAgent: '*', disallow: '/' },
      host: baseHost,
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api/'],
      },
    ],
    sitemap: `${baseHost}/sitemap.xml`,
    host: baseHost,
  };
}
