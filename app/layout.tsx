import "./globals.css";
import "@fontsource/fira-sans/400.css";
import "@fontsource/fira-sans/500.css";
import "@fontsource/fira-sans/600.css";
import "@fontsource/fira-sans/700.css";
import "@fontsource/fira-sans-condensed/500.css";
import "@fontsource/fira-sans-condensed/600.css";
import "@fontsource/fira-sans-condensed/700.css";
import MotionSettings from "./components/MotionSettings";
import SmoothScroll from "./components/SmoothScroll";
import { Analytics } from '@vercel/analytics/react';
import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.lukosgroup.kz'),

  // Запасные значения для страниц, которые не задали свои
  title: 'LUKOS GROUP - инженерия, ИТ и промышленный сервис',
  description:
    'Группа компаний LUKOS: техническое обследование зданий (Engineering), поставка ИТ-оборудования (Technologies), обслуживание промышленного оборудования (Maintenance).',

  // Общие для всех страниц группы
  authors: [{ name: 'LUKOS GROUP' }],
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: '68842502712a1169',
    yandex: 'c48008d0d9d66101',
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <SmoothScroll />
        <MotionSettings>{children}</MotionSettings>
        <Analytics />
      </body>
    </html>
  );
}
