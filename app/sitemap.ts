import { MetadataRoute } from 'next'
import { services as engineeringServices } from './engineering/services/data'

// Дата последнего изменения содержимого. Раньше стояло new Date(), и Google видел
// «изменено сегодня» после каждой сборки, даже если текст не менялся.
// Меняйте дату, когда правите тексты; для отдельных страниц - в PAGE_UPDATED.
const SITE_UPDATED = "2026-12-15";
const PAGE_UPDATED: Record<string, string> = {
  // "/engineering/projects": "2027-01-20",
};
const updated = (url: string) =>
  new Date(PAGE_UPDATED[url.replace("https://www.lukosgroup.kz", "")] ?? SITE_UPDATED);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://www.lukosgroup.kz',
      lastModified: updated('https://www.lukosgroup.kz'),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://www.lukosgroup.kz/engineering',
      lastModified: updated('https://www.lukosgroup.kz/engineering'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies',
      lastModified: updated('https://www.lukosgroup.kz/technologies'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/about',
      lastModified: updated('https://www.lukosgroup.kz/technologies/about'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/products',
      lastModified: updated('https://www.lukosgroup.kz/technologies/products'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/brands',
      lastModified: updated('https://www.lukosgroup.kz/technologies/brands'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/contact',
      lastModified: updated('https://www.lukosgroup.kz/technologies/contact'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/products/servers',
      lastModified: updated('https://www.lukosgroup.kz/technologies/products/servers'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/products/storage',
      lastModified: updated('https://www.lukosgroup.kz/technologies/products/storage'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/products/network',
      lastModified: updated('https://www.lukosgroup.kz/technologies/products/network'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/products/workstations',
      lastModified: updated('https://www.lukosgroup.kz/technologies/products/workstations'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/products/power',
      lastModified: updated('https://www.lukosgroup.kz/technologies/products/power'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/products/printing',
      lastModified: updated('https://www.lukosgroup.kz/technologies/products/printing'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/brands/lenovo',
      lastModified: updated('https://www.lukosgroup.kz/technologies/brands/lenovo'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/brands/dell',
      lastModified: updated('https://www.lukosgroup.kz/technologies/brands/dell'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/brands/hp',
      lastModified: updated('https://www.lukosgroup.kz/technologies/brands/hp'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/brands/hpe',
      lastModified: updated('https://www.lukosgroup.kz/technologies/brands/hpe'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/brands/huawei',
      lastModified: updated('https://www.lukosgroup.kz/technologies/brands/huawei'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/brands/cisco',
      lastModified: updated('https://www.lukosgroup.kz/technologies/brands/cisco'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/brands/synology',
      lastModified: updated('https://www.lukosgroup.kz/technologies/brands/synology'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/brands/apc',
      lastModified: updated('https://www.lukosgroup.kz/technologies/brands/apc'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/brands/legrand',
      lastModified: updated('https://www.lukosgroup.kz/technologies/brands/legrand'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/brands/asus',
      lastModified: updated('https://www.lukosgroup.kz/technologies/brands/asus'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/brands/acer',
      lastModified: updated('https://www.lukosgroup.kz/technologies/brands/acer'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://www.lukosgroup.kz/technologies/brands/digis',
      lastModified: updated('https://www.lukosgroup.kz/technologies/brands/digis'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://www.lukosgroup.kz/maintenance',
      lastModified: updated('https://www.lukosgroup.kz/maintenance'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.lukosgroup.kz/maintenance/services',
      lastModified: updated('https://www.lukosgroup.kz/maintenance/services'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.lukosgroup.kz/maintenance/process',
      lastModified: updated('https://www.lukosgroup.kz/maintenance/process'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.lukosgroup.kz/maintenance/about',
      lastModified: updated('https://www.lukosgroup.kz/maintenance/about'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.lukosgroup.kz/maintenance/contact',
      lastModified: updated('https://www.lukosgroup.kz/maintenance/contact'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.lukosgroup.kz/privacy',
      lastModified: updated('https://www.lukosgroup.kz/privacy'),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: 'https://www.lukosgroup.kz/terms',
      lastModified: updated('https://www.lukosgroup.kz/terms'),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: 'https://www.lukosgroup.kz/engineering/about',
      lastModified: updated('https://www.lukosgroup.kz/engineering/about'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.lukosgroup.kz/engineering/services',
      lastModified: updated('https://www.lukosgroup.kz/engineering/services'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://www.lukosgroup.kz/engineering/projects',
      lastModified: updated('https://www.lukosgroup.kz/engineering/projects'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://www.lukosgroup.kz/engineering/contact',
      lastModified: updated('https://www.lukosgroup.kz/engineering/contact'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
      ...engineeringServices.map((s) => ({
      url: `https://www.lukosgroup.kz/engineering/services/${s.id}`,
      lastModified: new Date(SITE_UPDATED),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
