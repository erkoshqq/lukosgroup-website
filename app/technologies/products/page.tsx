import type { Metadata } from 'next'
import Link from 'next/link'
import DivisionPageHero from '../../components/DivisionPageHero'
import TechCTA from '../TechCTA'
import BrandLogo from '../../components/BrandLogo'
import { categories, brandByName } from '../data'
import { getBrandLogo } from '../partnerLogos'
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd"

export const metadata: Metadata = {
  title: 'Оборудование: серверы, СХД, сети, ИБП | Lukos Technologies',
  description:
    'Серверы, системы хранения данных, сетевое оборудование, рабочие станции, ИБП и печатная техника с поставкой по Казахстану.',
  alternates: { canonical: 'https://www.lukosgroup.kz/technologies/products' },
  openGraph: {
    images: [{ url: '/technologies/opengraph-image.png', width: 1200, height: 630 }],
    title: 'Оборудование - Lukos Technologies',
    description: 'Серверы, СХД, сети, рабочие станции, ИБП и печатная техника.',
    url: 'https://www.lukosgroup.kz/technologies/products',
    siteName: 'LUKOS GROUP',
    locale: 'ru_KZ',
    type: 'website',
  },
}

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Lukos Technologies", path: "/technologies" }, { name: "Оборудование", path: "/technologies/products" }]} />
      <DivisionPageHero
        title="Что мы поставляем"
        description="Серверы, хранение данных, сети, рабочие места, питание и печать. Подберём технику под ваше ТЗ."
      />

      <section className="w-full bg-white text-ink py-16 md:py-24 px-6">
        <ol className="max-w-[1400px] mx-auto border-t border-rule">
          {categories.map((c) => (
            <li key={c.slug} id={c.slug} className="scroll-mt-28 border-b border-rule py-10 grid lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5">
                <h2 className="text-3xl font-semibold leading-tight">
                  <Link href={`/technologies/products/${c.slug}`} className="hover:underline underline-offset-4">
                    {c.title}
                  </Link>
                </h2>
                <p className="mt-3 text-lg text-graphite leading-relaxed">{c.text}</p>
                <Link
                  href={`/technologies/products/${c.slug}`}
                  className="inline-block mt-5 font-medium underline underline-offset-[6px] decoration-1 hover:decoration-2"
                >
                  Подробнее о категории
                </Link>
              </div>
              <ul className="lg:col-span-6 lg:col-start-7 grid grid-cols-3 sm:grid-cols-4 border-t border-l border-rule self-start">
                {c.brands.map((b) => {
                  const brand = brandByName(b)
                  if (!brand) return null
                  return (
                    <li key={b} className="border-r border-b border-rule">
                      <Link href={`/technologies/brands/${brand.slug}`} className="flex h-20 items-center justify-center px-4" title={brand.name}>
                        <BrandLogo
                          name={brand.name}
                          logo={getBrandLogo(brand.slug)}
                          align="center"
                          className="h-9 w-full"
                          fallbackClassName="text-sm font-semibold text-graphite text-center leading-tight"
                        />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </li>
          ))}
        </ol>
        <p className="max-w-[1400px] mx-auto mt-10 text-lg text-graphite">
          Нужной позиции нет в списке? Мы работаем с более чем 150 брендами.{' '}
          <Link href="/technologies/contact" className="text-ink font-medium underline underline-offset-4">
            Опишите задачу
          </Link>
          , и мы подберём оборудование.
        </p>
      </section>

      <TechCTA />
    </>
  )
}
