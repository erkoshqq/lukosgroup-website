import type { Metadata } from 'next'
import Link from 'next/link'
import DivisionPageHero from '../../components/DivisionPageHero'
import BrandLogo from '../../components/BrandLogo'
import TechCTA from '../TechCTA'
import { brandList } from '../data'
import { getBrandLogo } from '../partnerLogos'
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd"

export const metadata: Metadata = {
  title: 'Бренды и производители | Lukos Technologies',
  description:
    'Официальный дилер Lenovo, Dell, HP, HPE, Cisco, Huawei и других производителей. Поставляем оборудование более 150 брендов.',
  alternates: { canonical: 'https://www.lukosgroup.kz/technologies/brands' },
  openGraph: {
    images: [{ url: '/technologies/opengraph-image.png', width: 1200, height: 630 }],
    title: 'Бренды - Lukos Technologies',
    description: 'Официальный дилер ведущих производителей ИТ-оборудования.',
    url: 'https://www.lukosgroup.kz/technologies/brands',
    siteName: 'LUKOS GROUP',
    locale: 'ru_KZ',
    type: 'website',
  },
}

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Lukos Technologies", path: "/technologies" }, { name: "Бренды", path: "/technologies/brands" }]} />
      <DivisionPageHero
        title="Официальный дилер ведущих производителей"
        description="Работаем через официальных дистрибьюторов и поставляем оригинальную технику более 150 международных производителей. Ниже основные бренды, полный список шире."
      />

      <section className="w-full bg-white text-ink py-16 md:py-24 px-6">
        <ul className="max-w-[1400px] mx-auto border-t border-rule">
          {brandList.map((b) => (
            <li key={b.name} className="border-b border-rule">
              <Link href={`/technologies/brands/${b.slug}`} className="group grid sm:grid-cols-[12rem_minmax(0,14rem)_1fr] items-center gap-x-10 gap-y-2 py-6">
                <BrandLogo name={b.name} logo={getBrandLogo(b.slug)} className="h-12 w-40" />
                <h2 className="text-xl font-semibold font-sans group-hover:underline underline-offset-4">{b.name}</h2>
                <p className="text-graphite leading-relaxed">{b.text}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="max-w-[1400px] mx-auto mt-10 text-lg text-graphite">
          Нужного бренда нет в списке? Поставляем оборудование и других производителей.{' '}
          <Link href="/technologies/contact" className="text-ink font-medium underline underline-offset-4">
            Напишите, что нужно
          </Link>
          .
        </p>
      </section>

      <TechCTA />
    </>
  )
}
