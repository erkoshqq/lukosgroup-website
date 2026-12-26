import type { Metadata } from 'next'
import DivisionPageHero from '../../components/DivisionPageHero'
import SectionHeading from '../../components/SectionHeading'
import RuledList from '../../components/RuledList'
import TechCTA from '../TechCTA'
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd"

export const metadata: Metadata = {
  title: 'О направлении | Lukos Technologies',
  description:
    'Lukos Technologies - поставки ИТ-инфраструктуры для бизнеса и госсектора Казахстана: подбор, поставка, монтаж и настройка оборудования.',
  alternates: { canonical: 'https://www.lukosgroup.kz/technologies/about' },
  openGraph: {
    images: [{ url: '/technologies/opengraph-image.png', width: 1200, height: 630 }],
    title: 'О направлении - Lukos Technologies',
    description: 'Поставки ИТ-инфраструктуры для бизнеса и госсектора.',
    url: 'https://www.lukosgroup.kz/technologies/about',
    siteName: 'LUKOS GROUP',
    locale: 'ru_KZ',
    type: 'website',
  },
}

const principles = [
  {
    title: 'Без привязки к производителю',
    text: 'Подбираем оборудование строго по техническим требованиям заказчика и, когда это выгодно, предлагаем альтернативные решения от ведущих мировых брендов.',
  },
  {
    title: 'Участие в закупках',
    text: 'Участвуем в государственных и коммерческих закупках в качестве поставщика: готовим заявку строго по опубликованным требованиям заказчика.',
  },
  {
    title: 'Оригинальное оборудование',
    text: 'Закупаем технику у официальных дистрибьюторов производителей: поставляем оригинальное оборудование с гарантией производителя и сопровождаем проект до ввода в эксплуатацию.',
  },
]

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Lukos Technologies", path: "/technologies" }, { name: "О направлении", path: "/technologies/about" }]} />
      <DivisionPageHero
        title="Поставляем ИТ-инфраструктуру под задачу заказчика"
        description="Lukos Technologies - направление группы компаний LUKOS по комплексным поставкам серверного оборудования, систем хранения данных и сетевых решений."
      />

      <section className="w-full bg-white text-ink py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <h2 className="text-4xl md:text-5xl font-semibold leading-[1.05]">Поставка, монтаж и настройка у одного исполнителя</h2>
            <div className="mt-8 space-y-5 text-lg text-graphite leading-relaxed max-w-[40rem]">
              <p>
                Поставляем серверы, системы хранения данных и сетевое оборудование, в том числе по итогам
                государственных и коммерческих закупок.
              </p>
              <p>
                Подбираем технику строго по техническим требованиям заказчика, без привязки к одному
                производителю. Если аналог другого бренда подходит по ТЗ и выгоднее, предлагаем его заранее.
              </p>
              <p>
                После поставки монтируем и настраиваем оборудование на месте и вводим его в эксплуатацию:
                отдельных исполнителей искать не нужно.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="text-3xl font-semibold">С кем работаем</h2>
            <div className="mt-6">
              <RuledList
                items={[
                  {
                    title: 'Бизнес',
                    text: 'Компании, которым нужна инфраструктура под конкретную задачу: серверы, хранение данных, сеть, рабочие места.',
                  },
                  {
                    title: 'Государственный сектор',
                    text: 'Участвуем в объявленных закупках как поставщик и поставляем оборудование по заключённым договорам.',
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-concrete text-ink py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto">
          <SectionHeading title="Как мы строим работу с заказчиком" />
          <RuledList items={principles} />
        </div>
      </section>

      <TechCTA />
    </>
  )
}
