import type { Metadata } from 'next'
import Link from 'next/link'
import { getPhones } from '../components/contactInfo'
import DivisionPageHero from '../components/DivisionPageHero'
import SectionHeading from '../components/SectionHeading'
import RuledList from '../components/RuledList'
import MaintCTA from './MaintCTA'
import Timeline from './Timeline'
import { services, principles, equipment, industries } from './data'

export const metadata: Metadata = {
  title: 'Обслуживание промышленного оборудования | Lukos Maintenance',
  description:
    'Плановое и аварийное обслуживание и ремонт оборудования на производстве: бригада на объекте заказчика, сварка, электрика, запчасти.',
  alternates: { canonical: 'https://www.lukosgroup.kz/maintenance' },
  openGraph: {
    images: [{ url: '/maintenance/opengraph-image.png', width: 1200, height: 630 }],
    title: 'Lukos Maintenance - обслуживание и ремонт оборудования',
    description: 'Бригада на объекте заказчика: плановое и аварийное обслуживание, сварка, электрика, запчасти.',
    url: 'https://www.lukosgroup.kz/maintenance',
    siteName: 'LUKOS GROUP',
    locale: 'ru_KZ',
    type: 'website',
  },
}

const highlights = [
  { value: 'Своя бригада', label: 'механики, электрики и сварщики работают на вашей площадке' },
  { value: 'Учёт в SAP', label: 'заявки и акты ведём в системе учёта заказчика' },
  { value: 'Пищевое производство', label: 'опыт работы на действующей линии, по стандартам ОТ и ПБ' },
]


export default function Page() {
  return (
    <>
      <DivisionPageHero
        tall
        eyebrow="LUKOS MAINTENANCE"
        title="Обслуживание и ремонт оборудования на вашем производстве"
        description="Собственная бригада работает на объекте заказчика по заявкам, в его системах учёта и по его стандартам безопасности."
      >
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            href="/maintenance/contact"
            className="inline-flex items-center px-7 py-4 bg-white text-navy font-medium rounded-sm hover:bg-concrete transition-colors"
          >
            Оставить заявку
          </Link>
          <a href={getPhones('maintenance')[0].href} className="text-lg font-medium underline underline-offset-[6px] decoration-1 hover:decoration-2">
            {getPhones('maintenance')[0].label}
          </a>
        </div>

        <dl className="mt-14 grid sm:grid-cols-3 gap-6 max-w-[60rem] border-t border-white/20 pt-6">
          {highlights.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-white/70 leading-snug">{s.label}</dt>
              <dd className="font-cond text-2xl font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </DivisionPageHero>

      {/* Услуги */}
      <section className="w-full bg-white text-ink py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto">
          <SectionHeading
            title="Что мы делаем"
            description="От планового обслуживания до аварийного ремонта: механика, электрика, сварка и запчасти."
          />
          <RuledList items={services.map((s) => ({ title: s.title, text: s.text, href: `/maintenance/services#${s.slug}` }))} />
          <p className="mt-8 text-graphite">
            Нужной работы нет в списке?{' '}
            <Link href="/maintenance/contact" className="text-ink font-medium underline underline-offset-4">
              Опишите задачу
            </Link>
            , мы оценим объём и скажем, возьмёмся ли.
          </p>
        </div>
      </section>

      {/* Оборудование и вибродиагностика */}
      <section className="w-full bg-navy text-white py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="text-4xl md:text-5xl font-semibold leading-[1.05]">С каким оборудованием работаем</h2>
            <p className="mt-5 text-lg text-white/75 leading-relaxed">
              Динамическое оборудование на действующих производствах. Состояние приводов, редукторов и насосов
              оцениваем по вибрации: видим развивающийся дефект заранее и планируем ремонт, а не останавливаем
              линию аварийно.
            </p>
            <Link href="/maintenance/services#vibration" className="inline-block mt-6 font-medium underline underline-offset-[6px] decoration-1 hover:decoration-2">
              Про вибродиагностику
            </Link>
          </div>
          <div className="lg:col-span-7">
            <RuledList dark items={equipment.map((e) => ({ title: e.title, text: e.text }))} />
          </div>
        </div>
      </section>

      {/* Как работаем */}
      <section className="w-full bg-white text-ink py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto">
          <SectionHeading
            title="От заявки до акта"
            description="Подстраиваемся под процессы предприятия, а не наоборот."
          />
          <Timeline />
          <Link href="/maintenance/process" className="inline-block mt-10 font-medium underline underline-offset-[6px] decoration-1 hover:decoration-2">
            Подробнее о порядке работы
          </Link>
        </div>
      </section>

      {/* Почему мы и отрасли */}
      <section className="w-full bg-concrete text-ink py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-semibold leading-[1.05]">Что важно предприятию</h2>
            <div className="mt-8">
              <RuledList items={principles.map((p) => ({ title: p.title, text: p.text }))} />
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-semibold leading-[1.05]">Отрасли</h2>
            <div className="mt-8">
              <RuledList items={industries.map((i) => ({ title: i.title, text: i.text }))} />
            </div>
          </div>
        </div>
      </section>

      <MaintCTA />
    </>
  )
}
