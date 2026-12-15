import type { Metadata } from 'next'
import GroupHomePage from './GroupHomePage'
import { contactInfo } from './components/contactInfo'

export const metadata: Metadata = {
  title: 'LUKOS GROUP - инженерия, ИТ и промышленный сервис',
  description:
    'Группа компаний LUKOS GROUP: техническое обследование зданий, поставка ИТ-оборудования и обслуживание производства по всему Казахстану.',
  alternates: { canonical: 'https://www.lukosgroup.kz' },
  openGraph: {
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630 }],
    title: 'LUKOS GROUP - инженерия, ИТ и промышленный сервис',
    description: 'Три направления одной группы компаний в Казахстане.',
    url: 'https://www.lukosgroup.kz',
    siteName: 'LUKOS GROUP',
    locale: 'ru_KZ',
    type: 'website',
  },
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'LUKOS GROUP',
  url: 'https://www.lukosgroup.kz',
  email: contactInfo.email.label,
  telephone: contactInfo.phones.map((p) => p.href.replace('tel:', '')),
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'KZ',
    addressLocality: 'Караганда',
    streetAddress: 'район им. Казыбек би, ул. Орлова, стр. 113/2',
  },
  areaServed: 'KZ',
  subOrganization: [
    { '@type': 'Organization', name: 'Lukos Engineering', url: 'https://www.lukosgroup.kz/engineering' },
    { '@type': 'Organization', name: 'Lukos Technologies', url: 'https://www.lukosgroup.kz/technologies' },
    { '@type': 'Organization', name: 'Lukos Maintenance', url: 'https://www.lukosgroup.kz/maintenance' },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <GroupHomePage />
    </>
  )
}
