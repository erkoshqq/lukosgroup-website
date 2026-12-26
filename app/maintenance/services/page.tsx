import type { Metadata } from 'next'
import Link from 'next/link'
import DivisionPageHero from '../../components/DivisionPageHero'
import MaintCTA from '../MaintCTA'
import { services } from '../data'
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd"

export const metadata: Metadata = {
  title: 'Услуги по обслуживанию оборудования | Lukos Maintenance',
  description:
    'Обслуживание и ремонт динамического оборудования, сварочные и электромонтажные работы, вибродиагностика и поставка запчастей.',
  alternates: { canonical: 'https://www.lukosgroup.kz/maintenance/services' },
  openGraph: {
    images: [{ url: '/maintenance/opengraph-image.png', width: 1200, height: 630 }],
    title: 'Услуги - Lukos Maintenance',
    description: 'Обслуживание и ремонт динамического оборудования на производстве.',
    url: 'https://www.lukosgroup.kz/maintenance/services',
    siteName: 'LUKOS GROUP',
    locale: 'ru_KZ',
    type: 'website',
  },
}

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Lukos Maintenance", path: "/maintenance" }, { name: "Услуги", path: "/maintenance/services" }]} />
      <DivisionPageHero
        title="Обслуживание и ремонт оборудования"
        description="Механика, электрика, сварка, запчасти и диагностика для действующего производства. Работаем на объекте заказчика по заявкам предприятия."
      />

      <section className="w-full bg-white text-ink py-16 md:py-24 px-6">
        <ul className="max-w-[1400px] mx-auto border-t border-rule">
          {services.map((s) => (
            <li key={s.slug} id={s.slug} className="scroll-mt-28 border-b border-rule py-10 grid lg:grid-cols-12 gap-6 lg:gap-10">
              <div className="lg:col-span-5">
                <h2 className="text-3xl font-semibold leading-tight">{s.title}</h2>
                <p className="mt-3 text-lg text-graphite leading-relaxed">{s.text}</p>
                {s.slug === 'vibration' && (
                  <p className="mt-3 text-lg text-graphite leading-relaxed">
                    Видим развивающийся дефект заранее и планируем ремонт, а не останавливаем линию аварийно.
                  </p>
                )}
              </div>
              <ul className="lg:col-span-6 lg:col-start-7 space-y-3">
                {s.details.map((d) => (
                  <li key={d} className="flex items-start gap-3 leading-relaxed">
                    <span className="w-2 h-px bg-ink mt-3 shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="max-w-[1400px] mx-auto mt-10 text-lg text-graphite">
          Нужной работы нет в списке?{' '}
          <Link href="/maintenance/contact" className="text-ink font-medium underline underline-offset-4">
            Опишите задачу
          </Link>
          , мы оценим объём и скажем, возьмёмся ли.
        </p>
      </section>

      <MaintCTA />
    </>
  )
}
