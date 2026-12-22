import type { Metadata } from 'next'
import Link from 'next/link'
import { getPhones } from '../components/contactInfo'
import DivisionPageHero from '../components/DivisionPageHero'
import SectionHeading from '../components/SectionHeading'
import ProcessTimeline from '../components/ProcessTimeline'
import RuledList from '../components/RuledList'
import LogoGrid from '../components/LogoGrid'
import TechCTA from './TechCTA'
import { categories, steps } from './data'
import { getPartnerItems } from './partnerLogos'

export const metadata: Metadata = {
  title: 'Поставка серверов и ИТ-оборудования | Lukos Technologies',
  description:
    'Поставка серверов, СХД, сетевого оборудования, ИБП и рабочих станций в Казахстане: подбор по ТЗ, поставка, монтаж и настройка.',
  alternates: { canonical: 'https://www.lukosgroup.kz/technologies' },
  openGraph: {
    images: [{ url: '/technologies/opengraph-image.png', width: 1200, height: 630 }],
    title: 'Lukos Technologies - поставка ИТ-инфраструктуры',
    description: 'Серверы, СХД и сети: подбор по ТЗ, поставка, монтаж и настройка.',
    url: 'https://www.lukosgroup.kz/technologies',
    siteName: 'LUKOS GROUP',
    locale: 'ru_KZ',
    type: 'website',
  },
}

const stats = [
  { value: '150+ брендов', label: 'официальный дилер, закупка у официальных дистрибьюторов' },
  { value: 'Поставка и монтаж', label: 'подбор по ТЗ, доставка, установка и настройка' },
  { value: 'Закупки', label: 'участвуем в государственных и коммерческих закупках как поставщик' },
]


export default function Page() {
  const partners = getPartnerItems()


  return (
    <>
      <DivisionPageHero
        tall
        eyebrow="LUKOS TECHNOLOGIES"
        title="Комплексные поставки ИТ-инфраструктуры"
        description="Серверы, системы хранения данных и сетевые решения для бизнеса и государственного сектора. Подбираем технику строго под ваше ТЗ."
      >
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            href="/technologies/contact"
            className="inline-flex items-center px-7 py-4 bg-white text-navy font-medium rounded-sm hover:bg-concrete transition-colors"
          >
            Обсудить поставку
          </Link>
          <a href={getPhones('technologies')[0].href} className="text-lg font-medium underline underline-offset-[6px] decoration-1 hover:decoration-2">
            {getPhones('technologies')[0].label}
          </a>
        </div>

        <dl className="mt-14 grid sm:grid-cols-3 gap-6 max-w-[60rem] border-t border-white/20 pt-6">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-white/70 leading-snug">{s.label}</dt>
              <dd className="font-cond text-2xl font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </DivisionPageHero>

      {/* Что поставляем: категории строками, у каждой бренды */}
      <section className="w-full bg-white text-ink py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto">
          <SectionHeading
            title="Что мы поставляем"
            description="Серверы, хранение данных, сети, рабочие места, питание и печать: всё для ИТ-инфраструктуры компании."
          />
          <RuledList
            items={categories.map((c) => ({
              title: c.title,
              text: `${c.text} Бренды: ${c.brands.join(', ')}.`,
              href: `/technologies/products/${c.slug}`,
            }))}
          />
          <Link href="/technologies/products" className="inline-block mt-8 font-medium underline underline-offset-[6px] decoration-1 hover:decoration-2">
            Всё оборудование
          </Link>
        </div>
      </section>

      {/* Как работаем */}
      <section className="w-full bg-concrete text-ink py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto">
          <SectionHeading
            title="От ТЗ до ввода в эксплуатацию"
            description="Берём на себя весь цикл: подбор, поставку, монтаж и настройку."
          />
          <ProcessTimeline steps={steps} />
        </div>
      </section>

      {/* Бренды */}
      <section className="w-full bg-white text-ink py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="text-4xl md:text-5xl font-semibold leading-[1.05]">Официальный дилер ведущих производителей</h2>
            <p className="mt-5 text-lg text-graphite leading-relaxed">
              Работаем через официальных дистрибьюторов и поставляем оригинальное оборудование более 150
              международных производителей.
            </p>
            <Link href="/technologies/brands" className="inline-block mt-6 font-medium underline underline-offset-[6px] decoration-1 hover:decoration-2">
              Все бренды
            </Link>
          </div>
          <div className="lg:col-span-8">
            <LogoGrid items={partners} />
          </div>
        </div>
      </section>

      <TechCTA />
    </>
  )
}
