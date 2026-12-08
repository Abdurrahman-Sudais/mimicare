import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/site'

const routes: { path: string; priority: number }[] = [
  { path: '', priority: 1 },
  { path: '/childcare', priority: 0.9 },
  { path: '/contact', priority: 0.8 },
  { path: '/about', priority: 0.7 },
  { path: '/gallery', priority: 0.5 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return routes.map(({ path, priority }) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: 'monthly',
    priority,
  }))
}
