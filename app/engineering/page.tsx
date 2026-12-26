import type { Metadata } from 'next'
import HomePage from './HomePage'

export const metadata: Metadata = {
  title: 'Обследование зданий и сооружений в Казахстане | Lukos Engineering',
  description: 'Инженерная компания из Караганды: обследование зданий и сооружений, неразрушающий контроль, испытания и геодезия по всему Казахстану. 3500+ объектов, 26 экспертов.',
  keywords: 'техническое обследование зданий, дефектоскопия караганда, неразрушающий контроль, обследование конструкций, НК металла, экспертиза зданий',
  alternates: { canonical: 'https://www.lukosgroup.kz/engineering' },
  openGraph: {
    images: [{ url: '/engineering/opengraph-image.png', width: 1200, height: 630 }],
    title: 'Lukos Engineering - обследование зданий и сооружений',
    description: '3500+ обследованных объектов по Казахстану. Лицензии и аккредитации',
    url: 'https://www.lukosgroup.kz/engineering',
    siteName: 'LUKOS GROUP',
    locale: 'ru_KZ',
    type: 'website',
  },
}

export default function Page() {
  return <HomePage />
}
