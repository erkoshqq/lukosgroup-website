import type { Metadata } from 'next'
import DivisionPageHero from '../../components/DivisionPageHero'
import RuledList from '../../components/RuledList'
import MaintCTA from '../MaintCTA'
import { industries } from '../data'
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd"

export const metadata: Metadata = {
  title: 'О направлении | Lukos Maintenance',
  description:
    'Lukos Maintenance - сервис и ремонт промышленного оборудования на производстве с опорой на инженерные ресурсы группы LUKOS GROUP.',
  alternates: { canonical: 'https://www.lukosgroup.kz/maintenance/about' },
  openGraph: {
    images: [{ url: '/maintenance/opengraph-image.png', width: 1200, height: 630 }],
    title: 'О направлении - Lukos Maintenance',
    description: 'Сервис и ремонт оборудования на производстве, опора на группу компаний LUKOS.',
    url: 'https://www.lukosgroup.kz/maintenance/about',
    siteName: 'LUKOS GROUP',
    locale: 'ru_KZ',
    type: 'website',
  },
}

const groupLinks = [
  {
    title: 'Lukos Engineering',
    text: 'Техническое обследование зданий и дефектоскопия: более 7 лет опыта в инженерной диагностике.',
    href: '/engineering',
  },
  {
    title: 'Lukos Technologies',
    text: 'Поставка серверного и ИТ-оборудования для бизнеса и государственного сектора.',
    href: '/technologies',
  },
]

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Lukos Maintenance", path: "/maintenance" }, { name: "О направлении", path: "/maintenance/about" }]} />
      <DivisionPageHero
        title="Бригада на вашем производстве"
        description="Lukos Maintenance - направление группы компаний LUKOS по обслуживанию и ремонту динамического оборудования на действующих предприятиях."
      />

      <section className="w-full bg-white text-ink py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <h2 className="text-4xl md:text-5xl font-semibold leading-[1.05]">Одна команда вместо нескольких подрядчиков</h2>
            <div className="mt-8 space-y-5 text-lg text-graphite leading-relaxed max-w-[40rem]">
              <p>
                Обслуживаем и ремонтируем приводы, редукторы, насосы, конвейеры и линии упаковки. Собственная
                бригада работает на объекте заказчика по заявкам.
              </p>
              <p>
                Работаем в системах учёта заказчика и по его стандартам безопасности, поэтому вам не нужно
                перестраивать свои процессы.
              </p>
              <p>Механику, электрику, сварку, запчасти и диагностику делает одна команда.</p>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="text-3xl font-semibold">Опыт</h2>
            <p className="mt-5 text-lg leading-relaxed">
              Обслуживаем действующее пищевое производство с жёсткими требованиями к безопасности и учёту
              работ: работаем по заявкам, ведём учёт в SAP заказчика, соблюдаем правила охраны труда и
              промышленной безопасности.
            </p>
            <p className="mt-5 text-graphite leading-relaxed">
              Опираемся на ресурсы группы LUKOS: техническое обследование и дефектоскопию с 7-летней историей
              и поставки оборудования.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full bg-concrete text-ink py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-semibold leading-[1.05]">Отрасли</h2>
            <p className="mt-4 text-graphite">Предприятия с приводами, редукторами, насосами и конвейерами.</p>
            <div className="mt-8">
              <RuledList items={industries.map((i) => ({ title: i.title, text: i.text }))} />
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-semibold leading-[1.05]">Другие направления группы</h2>
            <p className="mt-4 text-graphite">Инжиниринг, технологии и промышленный сервис.</p>
            <div className="mt-8">
              <RuledList items={groupLinks} />
            </div>
          </div>
        </div>
      </section>

      <MaintCTA />
    </>
  )
}
