import { products } from './catalog'

const BASE_URL = 'https://mg3d.vercel.app'

export default function sitemap() {
  const now = new Date()
  const productPages = products.map(product => ({
    url: `${BASE_URL}/produtos/${product.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  return [
    { url: BASE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    ...productPages,
  ]
}
