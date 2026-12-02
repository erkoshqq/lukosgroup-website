import type { Metadata } from 'next'
import HomePage from './HomePage'

export const metadata: Metadata = {
  title: 'Lukos Engineering — Техническое обследование зданий в Казахстане | Дефектоскопия',
  description: 'Профессиональное техническое обследование зданий и сооружений, дефектоскопия, неразрушающий контроль. 3500+ объектов, 26 экспертов. Лицензированная лаборатория в Караганде.',
  keywords: 'техническое обследование зданий, дефектоскопия караганда, неразрушающий контроль, обследование конструкций, НК металла, экспертиза зданий',
  alternates: { canonical: 'https://www.lukosgroup.kz/engineering' },
  openGraph: {
    title: 'Lukos Engineering — Техническое обследование зданий',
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
