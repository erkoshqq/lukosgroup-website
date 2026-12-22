import type { ComponentType } from 'react'

export interface TimelineStep {
  icon?: ComponentType<{ className?: string }>
  title: string
  text: string
}

// Шаги процесса: линия сверху, крупный номер, заголовок и текст. Нумерация, потому что это последовательность.
export default function ProcessTimeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className={`grid md:grid-cols-2 gap-x-10 gap-y-10 ${steps.length === 4 ? 'xl:grid-cols-4' : 'xl:grid-cols-5'}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="border-t-2 border-ink pt-5">
          <span className="font-cond text-5xl font-medium text-rule">{i + 1}</span>
          <h3 className="mt-3 text-xl font-semibold text-ink">{s.title}</h3>
          <p className="mt-2 text-graphite leading-relaxed">{s.text}</p>
        </li>
      ))}
    </ol>
  )
}
