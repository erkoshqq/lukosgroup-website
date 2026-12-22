import Link from 'next/link'

export interface RuledItem {
  title: string
  text?: string
  href?: string
}

// Список строками через линейки: название слева, пояснение справа.
// Замена сеткам одинаковых карточек со значками.
export default function RuledList({ items, dark = false }: { items: RuledItem[]; dark?: boolean }) {
  const line = dark ? 'border-white/20' : 'border-rule'
  const muted = dark ? 'text-white/70' : 'text-graphite'
  return (
    <ul className={`border-t ${line}`}>
      {items.map((it) => {
        const body = (
          <>
            <span className="text-xl font-semibold leading-snug group-hover:underline underline-offset-4">{it.title}</span>
            {it.text && <span className={`${muted} leading-relaxed`}>{it.text}</span>}
          </>
        )
        const cls = 'group grid sm:grid-cols-[minmax(0,18rem)_1fr] gap-x-10 gap-y-1 py-5'
        return (
          <li key={it.title} className={`border-b ${line}`}>
            {it.href ? <Link href={it.href} className={cls}>{body}</Link> : <div className={cls}>{body}</div>}
          </li>
        )
      })}
    </ul>
  )
}
