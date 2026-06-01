export default function robots() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://teeny-tiny-blog-app.vercel.app';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
