import type { Metadata } from 'next'
import DivisionPageHero from '../../components/DivisionPageHero'
import SectionHeading from '../../components/SectionHeading'
import Reveal from '../../components/Reveal'
import MaintCTA from '../MaintCTA'
import { steps, principles, team } from '../data'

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
      <DivisionPageHero
        eyebrow="КАК МЫ РАБОТАЕМ"
        title="Подстраиваемся под процессы предприятия"
        description="Работаем по заявкам, в системах учёта заказчика и по его стандартам безопасности"
      />

      {/* Шаги */}
      <section className="w-full bg-white py-24 md:py-32 px-6">
        <div className="max-w-[1100px] mx-auto">
          <SectionHeading
            eyebrow="ПОРЯДОК РАБОТЫ"
            title="От заявки до акта"
            description="Четыре понятных шага"
          />
          <div className="relative">
            <div className="absolute left-7 top-0 bottom-0 w-px bg-concrete hidden md:block" />
            <div className="space-y-6">
              {steps.map((s, i) => {
                const Icon = s.icon
                return (
                  <Reveal key={s.title} delay={i * 0.1}>
                    <div className="relative flex gap-6 bg-concrete p-8 rounded-sm border border-rule">
                      <div className="relative z-10 w-14 h-14 bg-navy rounded-sm flex items-center justify-center shrink-0">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-graphite mb-2">Шаг {i + 1}</p>
                        <h3 className="text-xl font-semibold text-ink mb-2">{s.title}</h3>
                        <p className="text-ink leading-relaxed mb-2">{s.text}</p>
                        <p className="text-graphite leading-relaxed">{s.details}</p>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Принципы */}
      <section className="w-full bg-concrete py-24 md:py-32 px-6">
        <div className="max-w-[1600px] mx-auto">
          <SectionHeading
            eyebrow="НА ОБЪЕКТЕ"
            title="Как мы работаем на предприятии"
            description="Особенности, которые важны для действующего производства"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((p, i) => {
              const Icon = p.icon
              return (
                <Reveal key={p.title} delay={i * 0.1}>
                  <div className="h-full bg-white p-8 rounded-sm shadow-sm transition-all duration-300">
                    <div className="w-14 h-14 bg-concrete rounded-sm flex items-center justify-center mb-6">
                      <Icon className="w-7 h-7 text-navy" />
                    </div>
                    <h3 className="text-xl font-semibold text-ink mb-3">{p.title}</h3>
                    <p className="text-graphite leading-relaxed">{p.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Команда */}
      <section className="w-full bg-white py-24 px-6">
        <div className="max-w-[1100px] mx-auto">
          <SectionHeading
            eyebrow="КОМАНДА"
            title="Кто выезжает на объект"
            description="Собственная команда, закрывающая весь цикл работ"
          />
          <Reveal>
            <div className="flex flex-wrap justify-center gap-3">
              {team.map((t) => (
                <span key={t} className="text-base text-navy bg-concrete rounded-sm px-5 py-3">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <MaintCTA />
    </>
  )
}
