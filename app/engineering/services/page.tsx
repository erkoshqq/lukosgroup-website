import type { Metadata } from 'next'
import ServicesPage from './ServicePage';
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd"

export const metadata: Metadata = {
  title: 'Услуги по обследованию зданий | Lukos Engineering',
  description: 'Техническое обследование зданий, дефектоскопия, лабораторные испытания, геодезия, поверочный расчёт и геологические изыскания.',
  keywords: 'услуги технического обследования, дефектоскопия услуги, неразрушающий контроль цена, обследование зданий стоимость, лабораторные испытания',
  alternates: { canonical: 'https://www.lukosgroup.kz/engineering/services' },
  openGraph: {
    images: [{ url: '/engineering/opengraph-image.png', width: 1200, height: 630 }],
    title: 'Услуги Lukos Engineering',
    description: 'Техническое обследование, дефектоскопия, лабораторные испытания, геодезия',
    url: 'https://www.lukosgroup.kz/engineering/services',
    siteName: 'LUKOS GROUP',
    locale: 'ru_KZ',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Lukos Engineering", path: "/engineering" }, { name: "Услуги", path: "/engineering/services" }]} />
      <ServicesPage />
    </>
  );
}