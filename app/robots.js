export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: 'https://mg3d.vercel.app/sitemap.xml',
    host: 'https://mg3d.vercel.app',
  }
}
