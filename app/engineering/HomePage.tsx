import Image from "next/image";
import Link from "next/link";
import CertificatesSlider from "../components/CertificatesSlider";
import ClientsMarquee from "../components/ClientsMarquee";
import InstrumentsCarousel from "../components/InstrumentsCarousel";
import { contactInfo } from "../components/contactInfo";
import { LICENSE_SURVEY } from "../components/permitDocuments";
import { services } from "./services/data";
import { ACCREDITATION, seoContent } from "./services/seoContent";
import { projects } from "./projects/projectsData";

// Главная Lukos Engineering.
// Идея: страница говорит языком технического заключения. Главный элемент -
// шкала категорий технического состояния: это то, что заказчик получает на руки.
// Палитра: бетон, графит, тёмно-синий бренда; цвет только у категорий состояния.


const C = {
  concrete: "#ECEEEC",
  ink: "#15191D",
  graphite: "#5A636B",
  rule: "#CDD2D4",
  navy: "#14284B",
};

const CATEGORIES = [
  {
    name: "Нормативное",
    color: "#2F7D4F",
    meaning: "Конструкции соответствуют нормам и проекту.",
    action: "Эксплуатация без ограничений",
  },
  {
    name: "Работоспособное",
    color: "#7FA83A",
    meaning: "Есть дефекты, но несущая способность обеспечена.",
    action: "Эксплуатация с контролем, плановый ремонт",
  },
  {
    name: "Ограниченно работоспособное",
    color: "#D99A16",
    meaning: "Несущая способность снижена, есть риск при росте нагрузок.",
    action: "Усиление и ограничение нагрузок",
  },
  {
    name: "Аварийное",
    color: "#C2412D",
    meaning: "Есть опасность обрушения.",
    action: "Вывод людей, срочные противоаварийные меры",
  },
];

const STEPS = [
  {
    title: "Заявка и оценка объёма",
    text: "Вы присылаете адрес, назначение и площадь объекта, по возможности проект. Называем состав работ, срок и стоимость.",
  },
  {
    title: "Работы на объекте",
    text: "Осмотр, обмеры, замеры прочности, вскрытия и геодезия. Обычно от 3 дней, зависит от размера здания.",
  },
  {
    title: "Расчёты и заключение",
    text: "Обрабатываем замеры, выполняем поверочный расчёт и готовим заключение, примерно 5 дней после выезда.",
  },
  {
    title: "Сдача заключения",
    text: "Передаём заключение с подписями и печатью и объясняем выводы и рекомендации.",
  },
];

const FACTS = [
  { value: "3500+", label: "обследованных объектов" },
  { value: "26", label: "инженеров и специалистов" },
  { value: "14", label: "видов оборудования неразрушающего контроля" },
  { value: "7 лет", label: "работаем по всему Казахстану" },
];

const inspection = seoContent["technical-inspection"];
const heroProject = projects.find((p) => p.id === "2025-07")!;
const showcase = ["2024-19", "2024-18", "2025-12", "2026-01"].map((id) => projects.find((p) => p.id === id)!);
const phone = contactInfo.phones[0];

export default function HomePage() {
  return (
    <main className={"text-ink bg-white"}>
      {/* Первый экран */}
      <section style={{ background: C.concrete }} className="pt-28 md:pt-36 pb-16 md:pb-24 px-6">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <div className="lg:col-span-7">
            <h1 className={`font-cond font-semibold tracking-[-0.01em] leading-[1.02] text-[2.75rem] sm:text-6xl xl:text-[5.25rem]`}>
              Техническое обследование зданий и&nbsp;сооружений
            </h1>
            <p className="mt-6 max-w-[38rem] text-lg md:text-xl leading-relaxed" style={{ color: C.graphite }}>
              Определяем, в каком состоянии несущие конструкции, и выдаём заключение, которое принимают
              ГАСК, банки и суды. Выезжаем на объекты по всему Казахстану.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/engineering/contact"
                className="inline-flex items-center px-7 py-4 text-white font-medium rounded-sm hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ background: C.navy, outlineColor: C.navy }}
              >
                Оставить заявку
              </Link>
              <a href={phone.href} className="text-lg font-medium underline underline-offset-[6px] decoration-1 hover:decoration-2">
                {phone.label}
              </a>
            </div>
            <dl className="mt-12 grid sm:grid-cols-2 gap-6 max-w-[40rem] border-t pt-6 text-sm" style={{ borderColor: C.rule }}>
              <div>
                <dt style={{ color: C.graphite }}>Аккредитация на техническое обследование</dt>
                <dd className="mt-1 font-medium">№ {ACCREDITATION.number}, до {ACCREDITATION.validUntil}</dd>
              </div>
              <div>
                <dt style={{ color: C.graphite }}>Государственная лицензия на изыскания</dt>
                <dd className="mt-1 font-medium">№ {LICENSE_SURVEY.number}, I класс</dd>
              </div>
            </dl>
          </div>

          <figure className="lg:col-span-5">
            <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] overflow-hidden">
              <Image
                src={heroProject.images[0]}
                alt={heroProject.title}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm leading-snug" style={{ color: C.graphite }}>
              {heroProject.title}, {heroProject.year}. Прочность бетона, глубина трещин, армирование, геодезия и
              поверочный расчёт.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Главный элемент: шкала категорий */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-10">
            <h2 className={`font-cond lg:col-span-5 font-semibold text-4xl md:text-5xl leading-[1.05]`}>
              Главный вывод заключения - категория технического состояния
            </h2>
            <p className="lg:col-span-6 lg:col-start-7 text-lg leading-relaxed self-end" style={{ color: C.graphite }}>
              Каждой несущей конструкции присваиваем одну из четырёх категорий. От неё зависит, можно ли
              эксплуатировать здание дальше, что ремонтировать и в каком порядке.
            </p>
          </div>

          {/* Сплошная шкала от нормы к аварии, под ней описание каждой категории */}
          <ol className="mt-14 grid md:grid-cols-4">
            {CATEGORIES.map((c, i) => (
              <li key={c.name} className="relative pl-6 md:pl-0 pb-8 md:pb-0">
                <div className="absolute md:static left-0 top-0 bottom-0 w-1.5 md:w-auto md:h-4" style={{ background: c.color }} />
                <div className="md:pt-6 md:pr-8">
                  <p className="text-sm" style={{ color: C.graphite }}>Категория {i + 1}</p>
                  <h3 className={`font-cond mt-1 text-2xl font-semibold leading-tight`}>{c.name}</h3>
                  <p className="mt-3 leading-relaxed">{c.meaning}</p>
                  <p className="mt-3 text-sm font-medium" style={{ color: c.color }}>{c.action}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-20 grid lg:grid-cols-12 gap-10 border-t pt-10" style={{ borderColor: C.rule }}>
            <h3 className={`font-cond lg:col-span-4 text-2xl font-semibold`}>Что ещё есть в заключении</h3>
            <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10 gap-y-5">
              {inspection.deliverables.items
                .filter((d) => !d.startsWith("Категорию"))
                .map((d) => (
                  <li key={d} className="leading-relaxed pl-5 relative">
                    <span className="absolute left-0 top-[0.7em] w-2 h-px" style={{ background: C.ink }} />
                    {d}
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Люди на объектах: настоящие фото наших инженеров */}
      <section className="px-6 pb-20 md:pb-28">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-12 gap-4 md:gap-6">
          <figure className="col-span-2 md:col-span-6">
            <div className="relative aspect-[4/3]">
              <Image src="/images/spina2.jpg" alt="Инженер Lukos в производственном цехе" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          </figure>
          <figure className="md:col-span-3">
            <div className="relative aspect-[3/4] md:aspect-auto md:h-full">
              <Image src="/images/soinaipribor2.jpg" alt="Определение прочности стены прибором" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
            </div>
          </figure>
          <figure className="md:col-span-3">
            <div className="relative aspect-[3/4] md:aspect-auto md:h-full">
              <Image src="/images/nursipribor.jpg" alt="Геодезическая съёмка тахеометром" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
            </div>
          </figure>
          <p className="col-span-2 md:col-span-12 text-sm text-graphite">
            Наши инженеры на объектах: осмотр цеха, замер прочности стены, геодезическая съёмка.
          </p>
        </div>
      </section>

      {/* Кто принимает заключение */}
      <section style={{ background: C.concrete }} className="py-20 md:py-24 px-6">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className={`font-cond font-semibold text-4xl leading-[1.05]`}>Куда подают наше заключение</h2>
            <p className="mt-5 leading-relaxed" style={{ color: C.graphite }}>
              Заключение подписывают аттестованные эксперты, оно выдано по аккредитации I и II уровня
              ответственности.
            </p>
            <div className="relative aspect-[4/3] mt-8 hidden lg:block">
              <Image src="/images/nuray2.jpg" alt="Инженер Lukos на производственном объекте" fill sizes="30vw" className="object-cover" />
            </div>
          </div>
          <ul className="lg:col-span-7 lg:col-start-6 grid sm:grid-cols-2 border-t" style={{ borderColor: C.rule }}>
            {(inspection.accepters ?? []).map((a) => (
              <li key={a} className="py-5 pr-6 border-b text-lg leading-snug" style={{ borderColor: C.rule }}>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Порядок работ: это последовательность, поэтому нумерация */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <h2 className="lg:col-span-5 font-cond font-semibold text-4xl md:text-5xl leading-[1.05]">
              Как проходит обследование
            </h2>
            <div className="lg:col-span-7 relative aspect-[21/9]">
              <Image src="/images/team/tolshchinometriya-balka.webp" alt="Инженер Lukos измеряет толщину стальной балки ультразвуковым толщиномером" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </div>
          </div>
          <ol className="mt-12 grid md:grid-cols-2 xl:grid-cols-4 gap-x-10 gap-y-10">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t-2 pt-5" style={{ borderColor: C.ink }}>
                <span className={`font-cond text-5xl font-medium`} style={{ color: C.rule }}>{i + 1}</span>
                <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 leading-relaxed" style={{ color: C.graphite }}>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Проекты */}
      <section className="pb-20 md:pb-28 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-6 border-t pt-10" style={{ borderColor: C.rule }}>
            <h2 className={`font-cond font-semibold text-4xl md:text-5xl leading-[1.05]`}>Недавние объекты</h2>
            <Link href="/engineering/projects" className="font-medium underline underline-offset-[6px] decoration-1 hover:decoration-2">
              Все {projects.length} проектов
            </Link>
          </div>
          <div className="mt-10 grid md:grid-cols-12 gap-x-6 gap-y-10">
            {showcase.map((p, i) => (
              <Link
                key={p.id}
                href="/engineering/projects"
                className={`group block ${i === 0 ? "md:col-span-7" : i === 1 ? "md:col-span-5" : "md:col-span-6"}`}
              >
                <div className={`relative overflow-hidden ${i < 2 ? "aspect-[4/3] md:aspect-auto md:h-[440px]" : "aspect-[16/9]"}`}>
                  <Image
                    src={p.images[0]}
                    alt={p.title}
                    fill
                    sizes={i === 0 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-4">
                  <h3 className="font-semibold group-hover:underline underline-offset-4">{p.title}</h3>
                  <span className="text-sm shrink-0" style={{ color: C.graphite }}>{p.year}</span>
                </div>
                <p className="mt-1 text-sm" style={{ color: C.graphite }}>{p.works.length} видов работ</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Услуги */}
      <section style={{ background: C.navy }} className="py-20 md:py-24 px-6 text-white">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className={`font-cond font-semibold text-4xl leading-[1.05]`}>Услуги</h2>
            <p className="mt-5 leading-relaxed text-white/70">
              Дефектоскопия, испытания, геодезия и расчёты обычно входят в техническое обследование. Каждую из
              них можно заказать отдельно.
            </p>
          </div>
          <ul className="lg:col-span-8 border-t border-white/20">
            {services.map((s) => (
              <li key={s.id} className="border-b border-white/20">
                <Link
                  href={`/engineering/services/${s.id}`}
                  className="group grid sm:grid-cols-[minmax(0,16rem)_1fr] gap-x-8 gap-y-1 py-5 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span className="text-xl font-semibold group-hover:underline underline-offset-4">{s.title}</span>
                  <span className="text-white/70 leading-relaxed">{s.shortDesc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Цифры */}
      <section className="py-16 md:py-20 px-6">
        <dl className="max-w-[1400px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-y-10">
          {FACTS.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end pr-6 border-l pl-6 first:border-l-0 first:pl-0 [&:nth-child(3)]:border-l-0 [&:nth-child(3)]:pl-0 lg:[&:nth-child(3)]:border-l lg:[&:nth-child(3)]:pl-6" style={{ borderColor: C.rule }}>
              <dt className="mt-2 leading-snug" style={{ color: C.graphite }}>{f.label}</dt>
              <dd className={`font-cond text-5xl md:text-6xl font-semibold`}>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <CertificatesSlider />
      <InstrumentsCarousel />
      <ClientsMarquee />
    </main>
  );
}
