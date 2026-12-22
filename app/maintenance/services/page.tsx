import type { Metadata } from 'next'
import Link from 'next/link'
import DivisionPageHero from '../../components/DivisionPageHero'
import SectionHeading from '../../components/SectionHeading'
import Reveal from '../../components/Reveal'
import MaintCTA from '../MaintCTA'
import { VibrationPanel } from '../visuals'
import { services } from '../data'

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
      <DivisionPageHero
        eyebrow="УСЛУГИ"
        title="Обслуживание и ремонт оборудования"
        description="Механика, электрика, сварка, запчасти и диагностика: полный цикл для действующего производства"
      />

      <section className="w-full bg-white py-24 md:py-32 px-6">
        <div className="max-w-[1600px] mx-auto">
          <SectionHeading
            eyebrow="ЧТО МЫ ДЕЛАЕМ"
            title="Наши услуги"
            description="Работаем на объекте заказчика, по заявкам предприятия"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((s, i) => {
              const Icon = s.icon

              // Вибродиагностика - новая услуга, показываем её крупно и с иллюстрацией
              if (s.slug === 'vibration') {
                return (
                  <Reveal key={s.slug} className="md:col-span-2">
                    <article
                      id={s.slug}
                      className="scroll-mt-28 rounded-sm bg-navy p-8 md:p-12 text-white"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                        <div>
                          <div className="flex flex-wrap items-center gap-3 mb-5">
                            <div className="w-14 h-14 bg-white/10 rounded-sm flex items-center justify-center">
                              <Icon className="w-7 h-7 text-white/75" />
                            </div>
                          </div>
                          <h3 className="text-2xl md:text-3xl font-semibold mb-4">{s.title}</h3>
                          <p className="text-white/75 leading-relaxed mb-4">{s.text}</p>
                          <p className="text-white/75 leading-relaxed mb-5">
                            Видим развивающийся дефект заранее и планируем ремонт, а не
                            останавливаем линию аварийно.
                          </p>
                          <ul className="space-y-2">
                            {s.details.map((d) => (
                              <li key={d} className="flex items-start gap-3 text-blue-50">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-300 mt-2.5 shrink-0" />
                                {d}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <VibrationPanel />
                      </div>
                    </article>
                  </Reveal>
                )
              }

              return (
                <Reveal key={s.slug} delay={(i % 2) * 0.1}>
                  <article
                    id={s.slug}
                    className="scroll-mt-28 h-full bg-concrete p-8 rounded-sm border border-rule transition-all duration-300"
                  >
                    <div className="flex items-start gap-5">
                      <div className="w-14 h-14 bg-concrete rounded-sm flex items-center justify-center shrink-0">
                        <Icon className="w-7 h-7 text-navy" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-ink mb-3">{s.title}</h3>
                        <p className="text-graphite leading-relaxed mb-4">{s.text}</p>
                        <ul className="space-y-2">
                          {s.details.map((d) => (
                            <li key={d} className="flex items-start gap-3 text-sm text-ink">
                              <span className="w-1.5 h-1.5 rounded-full bg-navy mt-2 shrink-0" />
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="w-full bg-concrete py-24 px-6">
        <div className="max-w-[1100px] mx-auto">
          <Reveal>
            <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm flex flex-col md:flex-row md:items-center gap-8">
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-ink mb-2">Не нашли нужную работу?</h3>
                <p className="text-graphite leading-relaxed">
                  Опишите задачу: мы оценим объём и подскажем, можем ли взяться за неё.
                </p>
              </div>
              <Link
                href="/maintenance/contact"
                className="shrink-0 inline-flex items-center justify-center px-6 py-3 bg-navy text-white font-semibold rounded-sm hover:bg-[#1d3866] transition-colors"
              >
                Обсудить задачу
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <MaintCTA />
    </>
  )
}
