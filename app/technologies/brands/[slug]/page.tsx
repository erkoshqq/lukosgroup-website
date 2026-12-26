import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import DivisionPageHero from '../../../components/DivisionPageHero'
import RuledList from '../../../components/RuledList'
import TechCTA from '../../TechCTA'
import { brandList, categoriesForBrand } from '../../data'
import BrandLogo from '../../../components/BrandLogo'
import { getBrandLogo } from '../../partnerLogos'
import BreadcrumbJsonLd from "../../../components/BreadcrumbJsonLd"

export function generateStaticParams() {
  return brandList.map((b) => ({ slug: b.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const brand = brandList.find((b) => b.slug === slug)
  if (!brand) return {}
  const title = `${brand.name} в Казахстане: дилер | Lukos Technologies`
  const description = `${brand.text}. Lukos Technologies - официальный дилер ${brand.name}: подбор по ТЗ, поставка, монтаж и настройка.`
  return {
    title,
    description,
    alternates: { canonical: `https://www.lukosgroup.kz/technologies/brands/${brand.slug}` },
    openGraph: {
      images: [{ url: '/technologies/opengraph-image.png', width: 1200, height: 630 }],
      title,
      description,
      url: `https://www.lukosgroup.kz/technologies/brands/${brand.slug}`,
      siteName: 'LUKOS GROUP',
      locale: 'ru_KZ',
      type: 'website',
    },
  }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const brand = brandList.find((b) => b.slug === slug)
  if (!brand) notFound()

  const logo = getBrandLogo(brand.slug)
  const cats = categoriesForBrand(brand.name)
  const others = brandList.filter((b) => b.slug !== brand.slug)

  const listItems = cats.length
    ? cats.map((c) => ({ title: c.title, text: c.text, href: `/technologies/products/${c.slug}` }))
    : (brand.products ?? []).map((p) => ({ title: p }))

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Lukos Technologies", path: "/technologies" }, { name: "Бренды", path: "/technologies/brands" }, { name: brand.name, path: `/technologies/brands/${brand.slug}` }]} />
      <DivisionPageHero title={`${brand.name} в Казахстане`} description={brand.text}>
        <Link
          href="/technologies/contact"
          className="inline-flex items-center mt-9 px-7 py-4 bg-white text-navy font-medium rounded-sm hover:bg-concrete transition-colors"
        >
          Запросить предложение
        </Link>
      </DivisionPageHero>

      <section className="w-full bg-white text-ink py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="relative h-24 w-64 mb-8">
              <BrandLogo name={brand.name} logo={logo} className="h-full w-full" fallbackClassName="font-cond text-4xl font-semibold text-ink" />
            </div>
            <h2 className="text-4xl font-semibold leading-[1.05]">Поставка оборудования {brand.name}</h2>
            <p className="mt-5 text-lg text-graphite leading-relaxed">
              Lukos Technologies - официальный дилер {brand.name}. Подбираем оборудование под ваше ТЗ,
              поставляем, монтируем и настраиваем на месте.
            </p>
          </div>
          {listItems.length > 0 && (
            <div className="lg:col-span-6 lg:col-start-7">
              <h3 className="text-sm text-graphite mb-3">{cats.length ? 'Категории оборудования' : 'Продукция'}</h3>
              <RuledList items={listItems} />
            </div>
          )}
        </div>
      </section>

      <section className="w-full bg-concrete text-ink py-16 md:py-20 px-6">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-3xl font-semibold">Другие бренды</h2>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-lg">
            {others.map((b) => (
              <li key={b.slug}>
                <Link href={`/technologies/brands/${b.slug}`} className="underline underline-offset-4 decoration-rule hover:decoration-ink">
                  {b.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TechCTA />
    </>
  )
}
