import type { Metadata } from 'next'
import AboutPageHero from './AboutPage';

export const metadata: Metadata = {
  title: 'О Lukos Engineering — 7 лет в техническом обследовании зданий | LUKOS GROUP',
  description: 'LUKOS GROUP - лидер в области технического обследования зданий в Казахстане. 7 лет опыта, 3500+ объектов, собственная лаборатория, команда из 26 экспертов.',
  keywords: 'о компании lukos, техническое обследование караганда, лаборатория неразрушающего контроля, аттестованные эксперты',
  alternates: { canonical: 'https://www.lukosgroup.kz/engineering/about' },
  openGraph: {
    title: 'О компании LUKOS GROUP',
    description: '7 лет опыта, 3500+ объектов, 26 экспертов',
    url: 'https://www.lukosgroup.kz/engineering/about',
    siteName: 'LUKOS GROUP',
    locale: 'ru_KZ',
    type: 'website',
  },
};

export default function Page() {
  return <AboutPageHero />
}