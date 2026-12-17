import type { Metadata } from 'next'
import ProjectsPage from './ProjectsPage';

export const metadata: Metadata = {
  title: 'Проекты и объекты | Lukos Engineering',
  description: 'Выполненные проекты технического обследования: промышленные эстакады, резервуары, ЛЭП, школы, административные и производственные здания по всему Казахстану.',
  keywords: 'проекты обследования зданий, кейсы технического обследования, портфолио дефектоскопии, реализованные проекты караганда',
  alternates: { canonical: 'https://www.lukosgroup.kz/engineering/projects' },
  openGraph: {
    images: [{ url: '/engineering/opengraph-image.png', width: 1200, height: 630 }],
    title: 'Проекты Lukos Engineering',
    description: '3500+ объектов по всему Казахстану',
    url: 'https://www.lukosgroup.kz/engineering/projects',
    siteName: 'LUKOS GROUP',
    locale: 'ru_KZ',
    type: 'website',
  },
};

export default function Page() {
  return <ProjectsPage />
}