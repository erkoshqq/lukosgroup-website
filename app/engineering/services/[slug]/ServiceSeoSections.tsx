import Link from "next/link";
import { ChevronDown, Scale } from "lucide-react";
import type { ServiceSeoContent } from "../seoContent";
import { services } from "../data";


// Короткие факты под hero: срок, заключение, аккредитация, опыт
export function ServiceFacts({ content }: { content: ServiceSeoContent }) {
  return (
    <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1100px] border-t border-white/20 pt-6">
      {content.facts.map((f) => (
        <div key={f.label}>
          <dt className="text-sm text-white/60">{f.label}</dt>
          <dd className="mt-1 font-cond text-2xl md:text-3xl font-semibold break-words">{f.value}</dd>
          {f.note && <dd className="text-sm text-white/70 mt-1">{f.note}</dd>}
        </div>
      ))}
    </dl>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-6">{children}</h2>;
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-ink">
          <span className="w-2 h-px bg-ink mt-3 shrink-0" />
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ServiceIntro({ content }: { content: ServiceSeoContent }) {
  return (
    <div className="space-y-5">
      {content.intro.map((p) => (
        <p key={p} className="text-ink text-lg leading-relaxed">{p}</p>
      ))}
    </div>
  );
}

export function ServiceMandatory({ content }: { content: ServiceSeoContent }) {
  if (!content.mandatory) return null;
  const m = content.mandatory;
  return (
    <div>
      <H2>{m.title}</H2>
      <ul className="grid md:grid-cols-2 gap-x-10 border-t border-rule">
        {m.items.map((item) => (
          <li key={item} className="py-4 border-b border-rule leading-relaxed">{item}</li>
        ))}
      </ul>
      <p className="text-sm text-graphite mt-4 flex items-start gap-2">
        <Scale className="w-4 h-4 mt-0.5 shrink-0" />
        <span>
          Источник:{" "}
          <a href={m.source.href} target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">
            {m.source.label}
          </a>
        </span>
      </p>
    </div>
  );
}

// Что получает заказчик + кто принимает заключение
export function ServiceDeliverables({ content }: { content: ServiceSeoContent }) {
  return (
    <div className={`grid gap-10 ${content.accepters ? "lg:grid-cols-2" : ""}`}>
      <div>
        <H2>{content.deliverables.title}</H2>
        <Bullets items={content.deliverables.items} />
      </div>
      {content.accepters && (
      <div>
        <H2>Кто принимает наше заключение</H2>
        <ul className="border-t border-rule">
          {content.accepters.map((a) => (
            <li key={a} className="py-3 border-b border-rule">{a}</li>
          ))}
        </ul>
      </div>
      )}
    </div>
  );
}

export function ServicePricing({ content }: { content: ServiceSeoContent }) {
  return (
    <div>
      <H2>Из чего складывается стоимость</H2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="border-t-2 border-ink pt-5">
          <h3 className="font-semibold text-ink mb-4 text-lg">Что влияет на цену</h3>
          <Bullets items={content.pricing.factors} />
        </div>
        <div className="border-t-2 border-ink pt-5">
          <h3 className="font-semibold text-ink mb-4 text-lg">Что подготовить для расчёта</h3>
          <Bullets items={content.pricing.prepare} />
        </div>
      </div>
      <div className="mt-8 p-6 md:p-8 bg-concrete flex flex-col md:flex-row md:items-center gap-4 justify-between">
        <p className="text-ink leading-relaxed">{content.pricing.note}</p>
        <Link
          href="/engineering/contact"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-navy text-white rounded-sm hover:bg-[#1d3866] transition-colors whitespace-nowrap"
        >
          Рассчитать стоимость
        </Link>
      </div>
    </div>
  );
}

export function ServicePerformer({ content }: { content: ServiceSeoContent }) {
  return (
    <div className="grid lg:grid-cols-2 gap-10">
      <div>
        <H2>Кто выполняет и на каком основании</H2>
        <div className="space-y-4">
          {content.performer.map((p) => (
            <p key={p} className="text-ink leading-relaxed">{p}</p>
          ))}
        </div>
      </div>
      <div>
        <H2>Где работаем</H2>
        <p className="text-ink leading-relaxed">{content.geography}</p>
        <Link href="/engineering/projects" className="inline-block mt-4 font-medium underline underline-offset-[6px] decoration-1 hover:decoration-2">
          Карта объектов и проекты
        </Link>
      </div>
    </div>
  );
}

export function ServiceFaq({ content }: { content: ServiceSeoContent }) {
  return (
    <div>
      <H2>Частые вопросы</H2>
      <div>
        {content.faq.map((item) => (
          <details key={item.q} className="group border-b border-rule first:border-t">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none py-5 font-medium text-ink">
              <h3 className="text-lg">{item.q}</h3>
              <ChevronDown className="w-5 h-5 text-graphite shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="pb-5 -mt-1 text-graphite leading-relaxed max-w-[44rem]">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export function ServiceRelated({ content }: { content: ServiceSeoContent }) {
  const items = content.related
    .map((id) => services.find((s) => s.id === id))
    .filter((s): s is (typeof services)[number] => Boolean(s));
  if (!items.length) return null;
  return (
    <div>
      <H2>Связанные услуги</H2>
      <ul className="border-t border-rule">
        {items.map((s) => (
          <li key={s.id} className="border-b border-rule">
            <Link href={`/engineering/services/${s.id}`} className="group grid sm:grid-cols-[minmax(0,16rem)_1fr] gap-x-10 gap-y-1 py-4">
              <span className="font-semibold group-hover:underline underline-offset-4">{s.title}</span>
              <span className="text-graphite">{s.shortDesc}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function faqJsonLd(content: ServiceSeoContent) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
