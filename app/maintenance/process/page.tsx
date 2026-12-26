import type { Metadata } from 'next'
import DivisionPageHero from '../../components/DivisionPageHero'
import SectionHeading from '../../components/SectionHeading'
import RuledList from '../../components/RuledList'
import MaintCTA from '../MaintCTA'
import { steps, principles, team } from '../data'
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd"

export const metadata: Metadata = {
  title: 'Как работаем | Lukos Maintenance',
  description:
    'Порядок работы Lukos Maintenance: заявка от предприятия, выезд бригады, учёт работ в SAP заказчика, акт выполненных работ. Соблюдение требований ОТ и ПБ.',
  alternates: { canonical: 'https://www.lukosgroup.kz/maintenance/process' },
  openGraph: {
    images: [{ url: '/maintenance/opengraph-image.png', width: 1200, height: 630 }],
    title: 'Как работаем - Lukos Maintenance',
    description: 'От заявки до акта: бригада на объекте, работа в системах заказчика.',
    url: 'https://www.lukosgroup.kz/maintenance/process',
    siteName: 'LUKOS GROUP',
    locale: 'ru_KZ',
    type: 'website',
  },
}

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Lukos Maintenance", path: "/maintenance" }, { name: "Как работаем", path: "/maintenance/process" }]} />
      <DivisionPageHero
        title="Подстраиваемся под процессы предприятия"
        description="Работаем по заявкам, в системах учёта заказчика и по его стандартам безопасности."
      />

      {/* Шаги: последовательность, поэтому нумерация */}
      <section className="w-full bg-white text-ink py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto">
          <SectionHeading title="От заявки до акта" />
          <ol className="border-t-2 border-ink">
            {steps.map((s, i) => (
              <li key={s.title} className="grid md:grid-cols-12 gap-4 md:gap-10 py-8 border-b border-rule">
                <span className="md:col-span-1 font-cond text-5xl font-medium text-rule leading-none">{i + 1}</span>
                <h3 className="md:col-span-4 text-2xl font-semibold leading-tight">{s.title}</h3>
                <div className="md:col-span-7">
                  <p className="text-lg leading-relaxed">{s.text}</p>
                  <p className="mt-2 text-graphite leading-relaxed">{s.details}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="w-full bg-concrete text-ink py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <h2 className="text-4xl font-semibold leading-[1.05]">Как мы работаем на предприятии</h2>
            <div className="mt-8">
              <RuledList items={principles.map((p) => ({ title: p.title, text: p.text }))} />
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h2 className="text-4xl font-semibold leading-[1.05]">Кто выезжает на объект</h2>
            <ul className="mt-8 border-t border-rule">
              {team.map((t) => (
                <li key={t} className="py-3 border-b border-rule">{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <MaintCTA />
    </>
  )
}
