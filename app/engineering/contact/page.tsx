import type { Metadata } from 'next'
import ContactPage from './ContactPage';

export const metadata: Metadata = {
  title: 'Контакты — Lukos Engineering | Техническое обследование в Караганде',
  description: 'Свяжитесь с нами: +7 708 953 7178, info@lukosgroup.kz. Офис в Караганде, ул. Орлова 113/2. Работаем по всему Казахстану. Бесплатная консультация.',
  keywords: 'контакты lukos group, техническое обследование караганда контакты, дефектоскопия телефон, заказать обследование здания',
  alternates: { canonical: 'https://www.lukosgroup.kz/engineering/contact' },
  openGraph: {
    title: 'Контакты LUKOS GROUP',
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