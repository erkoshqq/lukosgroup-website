import type { Metadata } from 'next'
import AboutPage from './AboutPage'
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd"

export const metadata: Metadata = {
  title: 'О компании: 3500+ объектов за 7 лет | Lukos Engineering',
  description: 'Lukos Engineering - техническое обследование зданий в Казахстане: 7 лет опыта, 3500+ объектов, 26 экспертов, лицензия и аккредитации.',
  keywords: 'о компании lukos, техническое обследование караганда, лаборатория неразрушающего контроля, аттестованные эксперты',
  alternates: { canonical: 'https://www.lukosgroup.kz/engineering/about' },
  openGraph: {
    images: [{ url: '/engineering/opengraph-image.png', width: 1200, height: 630 }],
    title: 'О направлении Lukos Engineering',
    description: '7 лет опыта, 3500+ объектов, 26 экспертов',
    url: 'https://www.lukosgroup.kz/engineering/about',
    siteName: 'LUKOS GROUP',
    locale: 'ru_KZ',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Lukos Engineering", path: "/engineering" }, { name: "О направлении", path: "/engineering/about" }]} />
      <AboutPage />
    </>
  );
}