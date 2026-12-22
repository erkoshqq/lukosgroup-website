import type { Metadata } from 'next'
import Link from 'next/link'
import { Building2, Server, Wrench } from 'lucide-react'
import GroupHeader from './components/GroupHeader'
import DivisionPageHero from './components/DivisionPageHero'
import Footer from './components/Footer'

export const metadata: Metadata = {
  title: 'Страница не найдена | LUKOS GROUP',
}

const divisions = [
  { href: '/engineering', icon: Building2, name: 'Lukos Engineering', text: 'Техническое обследование зданий, дефектоскопия' },
  { href: '/technologies', icon: Server, name: 'Lukos Technologies', text: 'Поставка серверного и ИТ-оборудования' },
  { href: '/maintenance', icon: Wrench, name: 'Lukos Maintenance', text: 'Обслуживание и ремонт оборудования' },
]

export default function NotFound() {
  return (
    <>
      <GroupHeader />
      <DivisionPageHero
        eyebrow="ОШИБКА 404"
        title="Страница не найдена"
        description="Возможно, адрес изменился или страница была удалена. Выберите направление, чтобы продолжить."
      >
        <Link
          href="/"
          className="inline-flex items-center justify-center mt-10 px-6 py-3 bg-navy hover:bg-[#1d3866] text-white font-semibold rounded-sm transition-colors"
        >
          На главную
        </Link>
      </DivisionPageHero>

      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {divisions.map((d) => {
            const Icon = d.icon
            return (
              <Link
                key={d.href}
                href={d.href}
                className="block bg-concrete p-8 rounded-sm border border-rule transition-all duration-300"
              >
                <div className="w-14 h-14 bg-concrete rounded-sm flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-navy" />
                </div>
                <h2 className="text-xl font-semibold text-ink mb-2">{d.name}</h2>
                <p className="text-graphite leading-relaxed">{d.text}</p>
              </Link>
            )
          })}
        </div>
      </section>

      <Footer />
    </>
  )
}
