import { getAllPostIds } from '@/lib/api';

export default async function sitemap() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://teeny-tiny-blog-app.vercel.app';

  const staticPages = [
    { url: siteUrl, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${siteUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  ];

  let postPages = [];
  try {
    const total = await getAllPostIds();
    postPages = Array.from({ length: total }, (_, i) => ({
      url: `${siteUrl}/${i + 1}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    }));
  } catch {
    // sitemap still works with static pages only
  }

  return [...staticPages, ...postPages];
}
