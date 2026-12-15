import type { Metadata } from 'next'
import ContactPage from './ContactPage';

export const metadata: Metadata = {
  title: 'Контакты | Lukos Engineering',
  description: 'Свяжитесь с нами: +7 708 953 7178, info@lukosgroup.kz. Офис в Караганде, ул. Орлова 113/2. Работаем по всему Казахстану. Бесплатная консультация.',
  keywords: 'контакты lukos group, техническое обследование караганда контакты, дефектоскопия телефон, заказать обследование здания',
  alternates: { canonical: 'https://www.lukosgroup.kz/engineering/contact' },
  openGraph: {
    images: [{ url: '/engineering/opengraph-image.png', width: 1200, height: 630 }],
    title: 'Контакты Lukos Engineering',
    description: 'Караганда, ул. Орлова 113/2. Телефон: +7 708 953 7178',
    url: 'https://www.lukosgroup.kz/engineering/contact',
    siteName: 'LUKOS GROUP',
    locale: 'ru_KZ',
    type: 'website',
  },
};

export default function Page() {
  return <ContactPage />
}