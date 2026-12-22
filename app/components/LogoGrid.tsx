import Image from 'next/image'

// Статичная сетка логотипов в ячейках с линейками. Замена бегущей строке.
export default function LogoGrid({ items, cols = 3 }: { items: { name: string; logo?: string }[]; cols?: 3 | 4 }) {
  return (
    <ul className={`grid grid-cols-2 sm:grid-cols-3 ${cols === 4 ? 'lg:grid-cols-4' : ''} border-t border-l border-rule`}>
      {items.map((c) => (
        <li key={c.name} className="relative h-24 md:h-28 border-r border-b border-rule bg-white">
          {c.logo ? (
            <Image
              src={c.logo}
              alt={c.name}
              fill
              sizes="(min-width: 1024px) 20vw, 33vw"
              unoptimized={c.logo.endsWith('.svg')}
              className="object-contain p-5 md:p-7 grayscale hover:grayscale-0 transition"
            />
          ) : (
            <span className="absolute inset-0 flex items-center justify-center font-cond text-xl font-semibold text-graphite">{c.name}</span>
          )}
        </li>
      ))}
    </ul>
  )
}
