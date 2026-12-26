import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import DivisionPageHero from '../../../components/DivisionPageHero'
import SectionHeading from '../../../components/SectionHeading'
import RuledList from '../../../components/RuledList'
import TechCTA from '../../TechCTA'
import { categories, brandByName } from '../../data'
import BrandLogo from '../../../components/BrandLogo'
import { getBrandLogo } from '../../partnerLogos'
import BreadcrumbJsonLd from "../../../components/BreadcrumbJsonLd"

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const category = categories.find((c) => c.slug === slug)
  if (!category) return {}
  const title = `${category.title} в Казахстане | Lukos Technologies`
  const description = `${category.text} Бренды: ${category.brands.join(', ')}. Подбор по ТЗ, поставка, монтаж и настройка.`
  return {
    title,
    description,
    alternates: { canonical: `https://www.lukosgroup.kz/technologies/products/${category.slug}` },
    openGraph: {
      images: [{ url: '/technologies/opengraph-image.png', width: 1200, height: 630 }],
      title,
      description,
      url: `https://www.lukosgroup.kz/technologies/products/${category.slug}`,
      siteName: 'LUKOS GROUP',
      locale: 'ru_KZ',
      type: 'website',
    },
  }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = categories.find((c) => c.slug === slug)
  if (!category) notFound()

  const others = categories.filter((c) => c.slug !== category.slug)

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Lukos Technologies", path: "/technologies" }, { name: "Оборудование", path: "/technologies/products" }, { name: category.title, path: `/technologies/products/${category.slug}` }]} />
      <DivisionPageHero title={category.title} description={category.text}>
        <Link
          href={`/technologies/contact?category=${category.slug}`}
          className="inline-flex items-center mt-9 px-7 py-4 bg-white text-navy font-medium rounded-sm hover:bg-concrete transition-colors"
        >
          Запросить предложение
        </Link>
      </DivisionPageHero>

      <section className="w-full bg-white text-ink py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto">
          <SectionHeading title="Бренды в этой категории" description="Производители, оборудование которых мы поставляем." />
          <ul className="border-t border-rule">
            {category.brands.map((name) => {
              const brand = brandByName(name)
              if (!brand) return null
              return (
                <li key={name} className="border-b border-rule">
                  <Link href={`/technologies/brands/${brand.slug}`} className="group grid sm:grid-cols-[12rem_minmax(0,14rem)_1fr] items-center gap-x-10 gap-y-2 py-6">
                    <BrandLogo name={brand.name} logo={getBrandLogo(brand.slug)} className="h-12 w-40" />
                    <span className="text-xl font-semibold group-hover:underline underline-offset-4">{brand.name}</span>
                    <span className="text-graphite leading-relaxed">{brand.text}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="w-full bg-concrete text-ink py-20 md:py-24 px-6">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-10">
          <h2 className="lg:col-span-4 text-4xl font-semibold leading-[1.05]">Другое оборудование</h2>
          <div className="lg:col-span-8">
            <RuledList items={others.map((c) => ({ title: c.title, text: c.text, href: `/technologies/products/${c.slug}` }))} />
          </div>
        </div>
      </section>

      <TechCTA />
    </>
  )
}
