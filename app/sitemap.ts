import type { MetadataRoute } from 'next';
import { getContent } from '@/lib/cms';
import { collectPageImageUrls, getBaseHost, readSavedSeoStatus } from '@/lib/seo';
import { getLatestVideos } from '@/lib/youtube';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseHost = getBaseHost();
  const [content, videos, seoStatus] = await Promise.all([
    getContent(),
    getLatestVideos(1),
    readSavedSeoStatus(),
  ]);

  const { homeImages, pressKitImages, photosImages } = collectPageImageUrls(content, baseHost);

  const ytMod = videos[0]?.published ? Date.parse(videos[0].published) : 0;
  const cmsMod = content.updatedAt ? Date.parse(content.updatedAt) : 0;
  const seoMod = seoStatus?.lastRunAt ? Date.parse(seoStatus.lastRunAt) : 0;

  const homeLastMod = new Date(Math.max(ytMod || 0, cmsMod || 0, seoMod || 0) || Date.now());
  const contentLastMod = new Date(Math.max(cmsMod || 0, seoMod || 0) || Date.now());

  return [
    {
      url: baseHost,
      lastModified: homeLastMod,
      changeFrequency: 'daily',
      priority: 1,
      images: homeImages,
    },
    {
      url: `${baseHost}/press-kit`,
      lastModified: contentLastMod,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: pressKitImages,
    },
    {
      url: `${baseHost}/photos`,
      lastModified: contentLastMod,
      changeFrequency: 'weekly',
      priority: 0.85,
      images: photosImages,
    },
  ];
}
