import Link from "next/link";
import { Clock, FileCheck, ShieldCheck, MapPin, ChevronDown, ArrowRight, Scale } from "lucide-react";
import type { ServiceSeoContent } from "../seoContent";
import { services } from "../data";

const factIcons = [Clock, FileCheck, ShieldCheck, MapPin];

// Короткие факты под hero: срок, заключение, аккредитация, опыт
export function ServiceFacts({ content }: { content: ServiceSeoContent }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-10 max-w-[1100px]">
      {content.facts.map((f, i) => {
        const Icon = factIcons[i % factIcons.length];
        return (
          <div key={f.label} className="rounded-xl p-4 md:p-5 border border-white/20 bg-white/5 backdrop-blur-sm">
            <Icon className="w-5 h-5 text-blue-300 mb-3" />
            <p className="text-xs uppercase tracking-wider text-blue-200 mb-1">{f.label}</p>
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-white break-words">{f.value}</p>
            {f.note && <p className="text-sm text-blue-200/80 mt-1">{f.note}</p>}
          </div>
        );
      })}
    </div>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">{children}</h2>;
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-gray-700">
          <span className="w-2 h-2 bg-blue-900 rounded-full mt-2.5 shrink-0" />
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
        <p key={p} className="text-gray-700 text-lg leading-relaxed">{p}</p>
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
      <ol className="grid md:grid-cols-2 gap-3">
        {m.items.map((item, i) => (
          <li key={item} className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-200">
            <span className="w-7 h-7 shrink-0 rounded-full bg-blue-900 text-white text-sm font-semibold flex items-center justify-center">
              {i + 1}
            </span>
            <span className="text-gray-700 leading-relaxed">{item}</span>
          </li>
        ))}
      </ol>
      <p className="text-sm text-gray-500 mt-4 flex items-start gap-2">
        <Scale className="w-4 h-4 mt-0.5 shrink-0" />
        <span>
          Источник:{" "}
          <a href={m.source.href} target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-700">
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
      <div className="p-6 md:p-8 bg-blue-900 text-white rounded-2xl self-start">
        <h2 className="text-2xl font-semibold mb-6">Кто принимает наше заключение</h2>
        <ul className="space-y-3">
          {content.accepters.map((a) => (
            <li key={a} className="flex items-start gap-3">
              <FileCheck className="w-5 h-5 text-blue-300 mt-0.5 shrink-0" />
              <span className="text-blue-50">{a}</span>
            </li>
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
        <div className="p-6 bg-white rounded-xl border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4 text-lg">Что влияет на цену</h3>
          <Bullets items={content.pricing.factors} />
        </div>
        <div className="p-6 bg-white rounded-xl border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4 text-lg">Что подготовить для расчёта</h3>
          <Bullets items={content.pricing.prepare} />
        </div>
      </div>
      <div className="mt-6 p-6 bg-blue-50 rounded-xl border-l-4 border-blue-900 flex flex-col md:flex-row md:items-center gap-4 justify-between">
        <p className="text-gray-700 leading-relaxed">{content.pricing.note}</p>
        <Link
          href="/engineering/contact"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap"
        >
          Рассчитать стоимость
          <ArrowRight className="w-4 h-4" />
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
            <p key={p} className="text-gray-700 leading-relaxed">{p}</p>
          ))}
        </div>
      </div>
      <div>
        <H2>Где работаем</H2>
        <p className="text-gray-700 leading-relaxed">{content.geography}</p>
        <Link href="/engineering/projects" className="inline-flex items-center gap-2 mt-4 text-blue-900 font-medium hover:underline">
          Карта объектов и проекты
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

export function ServiceFaq({ content }: { content: ServiceSeoContent }) {
  return (
    <div>
      <H2>Частые вопросы</H2>
      <div className="space-y-3">
        {content.faq.map((item) => (
          <details key={item.q} className="group bg-white rounded-xl border border-gray-200 open:shadow-sm">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 font-medium text-gray-900">
              <h3 className="text-lg">{item.q}</h3>
              <ChevronDown className="w-5 h-5 text-gray-500 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="px-5 pb-5 -mt-1 text-gray-700 leading-relaxed">{item.a}</p>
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
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((s) => {
          const Icon = s.icon;
          return (
            <Link
              key={s.id}
              href={`/engineering/services/${s.id}`}
              className="group p-5 bg-white rounded-xl border border-gray-200 hover:border-blue-900 transition-colors"
            >
              <Icon className="w-6 h-6 text-blue-900 mb-3" />
              <p className="font-semibold text-gray-900 mb-1">{s.title}</p>
              <p className="text-sm text-gray-600 line-clamp-2">{s.shortDesc}</p>
            </Link>
          );
        })}
      </div>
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
