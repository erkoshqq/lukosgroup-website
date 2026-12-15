import type { Metadata } from 'next'
import GroupHomePage from './GroupHomePage'

export const metadata: Metadata = {
  title: 'LUKOS GROUP - инженерия, ИТ и промышленный сервис',
  description:
    'Группа компаний LUKOS GROUP: техническое обследование зданий, поставка ИТ-оборудования и обслуживание производства по всему Казахстану.',
  alternates: { canonical: 'https://www.lukosgroup.kz' },
  openGraph: {
    title: 'LUKOS GROUP - Инженерия, технологии и промышленный сервис',
    description: 'Три направления одной группы компаний в Казахстане.',
    url: 'https://www.lukosgroup.kz',
    siteName: 'LUKOS GROUP',
    locale: 'ru_KZ',
    type: 'website',
  },
}

export default function Page() {
  return <GroupHomePage />
}
